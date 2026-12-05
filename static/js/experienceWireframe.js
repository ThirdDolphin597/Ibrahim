document.addEventListener('DOMContentLoaded', () => {
    const viewer = document.getElementById('sunkWireframe');
    const canvas = document.getElementById('sunkWireframeCanvas');
    const status = viewer?.querySelector('.wireframe-status');

    if (!viewer || !canvas || !status) {
        return;
    }

    const gl = canvas.getContext('webgl', {
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
    });

    if (!gl) {
        status.textContent = '3D MODEL UNAVAILABLE';
        console.error('WebGL is required to render the Sunk Robotics model.');
        return;
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const section = viewer.closest('.experience-section');
    const stage = viewer.closest('.experience-container');
    const header = document.querySelector('.header');
    const updateInset = () => section.style.setProperty('--viewer-top', `${header.offsetHeight + 8}px`);
    updateInset();
    new ResizeObserver(updateInset).observe(header);
    let positions;
    let explodeDirections;
    const homeYaw = -0.5;
    const homePitch = -0.08;
    let yaw = homeYaw;
    let pitch = homePitch;
    let panX = 0;
    let panY = 0;
    let zoom = 1;
    let indexCount = 0;
    let positionLocation;
    let yawLocation;
    let pitchLocation;
    let aspectLocation;
    let colorLocation;

    const vertexShaderSource = `
        attribute vec3 a_position;
        attribute vec3 a_center;
        uniform float u_explode;
        uniform vec2 u_pan;
        uniform float u_zoom;
        uniform float u_yaw;
        uniform float u_pitch;
        uniform float u_aspect;

        void main() {
            vec3 point = a_position + u_explode * a_center / max(length(a_center), 0.25);
            float cosYaw = cos(u_yaw);
            float sinYaw = sin(u_yaw);
            vec3 yawed = vec3(
                point.x * cosYaw + point.z * sinYaw,
                point.y,
                -point.x * sinYaw + point.z * cosYaw
            );

            float cosPitch = cos(u_pitch);
            float sinPitch = sin(u_pitch);
            vec3 rotated = vec3(
                yawed.x,
                yawed.y * cosPitch - yawed.z * sinPitch,
                yawed.y * sinPitch + yawed.z * cosPitch
            );

            gl_Position = vec4(
                rotated.x * u_zoom / u_aspect + u_pan.x,
                rotated.y * u_zoom + u_pan.y,
                0.0,
                1.0
            );
        }
    `;

    const fragmentShaderSource = `
        precision mediump float;
        uniform vec4 u_color;

        void main() {
            gl_FragColor = u_color;
        }
    `;

    const compileShader = (type, source) => {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);

        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            const message = gl.getShaderInfoLog(shader);
            gl.deleteShader(shader);
            throw new Error(`Unable to compile wireframe shader: ${message}`);
        }

        return shader;
    };

    const createProgram = () => {
        const program = gl.createProgram();
        const vertexShader = compileShader(gl.VERTEX_SHADER, vertexShaderSource);
        const fragmentShader = compileShader(gl.FRAGMENT_SHADER, fragmentShaderSource);

        gl.attachShader(program, vertexShader);
        gl.attachShader(program, fragmentShader);
        gl.linkProgram(program);
        gl.deleteShader(vertexShader);
        gl.deleteShader(fragmentShader);

        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            const message = gl.getProgramInfoLog(program);
            gl.deleteProgram(program);
            throw new Error(`Unable to link wireframe shader: ${message}`);
        }

        return program;
    };

    const parseColor = () => {
        const color = getComputedStyle(canvas).color;
        const channels = color.match(/[\d.]+/g)?.slice(0, 3).map(Number);

        if (!channels || channels.length !== 3) {
            throw new Error(`Unable to parse wireframe color: ${color}`);
        }

        return channels.map((channel) => channel / 255);
    };

    const resize = () => {
        const rect = canvas.getBoundingClientRect();
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        const renderWidth = Math.max(1, Math.round(rect.width * pixelRatio));
        const renderHeight = Math.max(1, Math.round(rect.height * pixelRatio));

        if (canvas.width !== renderWidth || canvas.height !== renderHeight) {
            canvas.width = renderWidth;
            canvas.height = renderHeight;
            gl.viewport(0, 0, renderWidth, renderHeight);
        }
        return rect;
    };

    const render = () => {
        const drawingArea = resize();
        const { width, height } = viewer.getBoundingClientRect();
        // Use one continuous scroll range from first entry through the short pinned finish.
        const stageStart = section.getBoundingClientRect().top + parseFloat(getComputedStyle(section).paddingTop);
        const entry = window.innerHeight;
        const progress = reduceMotion.matches ? 1 : Math.max(0, Math.min(1,
            (entry - stageStart) / (entry - parseFloat(getComputedStyle(stage).top)
                + parseFloat(getComputedStyle(section, '::after').height))));
        const remaining = 1 - progress * progress * (3 - 2 * progress);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(program);
        gl.uniform1f(explodeLocation, remaining * 0.95);
        gl.uniform1f(yawLocation, yaw + remaining * 0.65);
        const aspect = canvas.width / canvas.height;
        // Frame the scroll animation in its home view; orbiting must not change zoom.
        const angle = homeYaw + remaining * 0.65;
        const cy = Math.cos(angle), sy = Math.sin(angle);
        const cp = Math.cos(homePitch), sp = Math.sin(homePitch);
        const spread = remaining * 0.95;
        const oy = yaw + remaining * 0.65;
        const cosY = Math.cos(oy), sinY = Math.sin(oy);
        const cosP = Math.cos(pitch), sinP = Math.sin(pitch);
        let left = Infinity, right = -Infinity, bottom = Infinity, upper = -Infinity;
        let extent = 0;
        for (let i = 0; i < positions.length; i += 3) {
            const x = positions[i] + spread * explodeDirections[i];
            const y = positions[i + 1] + spread * explodeDirections[i + 1];
            const z = positions[i + 2] + spread * explodeDirections[i + 2];
            extent = Math.max(extent, Math.abs(x * cy + z * sy) * height / width,
                Math.abs(y * cp - (-x * sy + z * cy) * sp));
            const px = x * cosY + z * sinY;
            const py = y * cosP - (-x * sinY + z * cosY) * sinP;
            left = Math.min(left, px);
            right = Math.max(right, px);
            bottom = Math.min(bottom, py);
            upper = Math.max(upper, py);
        }
        // Keep the original pixel scale in the expanded buffer. Shift the frame
        // before reducing scale, and only reduce it if an entire span cannot fit.
        const fit = Math.min(0.98 * height / drawingArea.height / extent,
            1.98 * aspect / (right - left), 1.98 / (upper - bottom));
        const offsetX = Math.max(-0.99 - left * fit / aspect, Math.min(0, 0.99 - right * fit / aspect));
        const offsetY = Math.max(-0.99 - bottom * fit, Math.min(0, 0.99 - upper * fit));
        gl.uniform2f(panLocation, offsetX + panX * width / drawingArea.width,
            offsetY + panY * height / drawingArea.height);
        gl.uniform1f(zoomLocation, fit * zoom);
        gl.uniform1f(pitchLocation, pitch);
        gl.uniform1f(aspectLocation, aspect);

        const [red, green, blue] = parseColor();
        gl.uniform4f(colorLocation, red, green, blue, 0.68);
        gl.drawElements(gl.LINES, indexCount, gl.UNSIGNED_SHORT, 0);
    };

    let frame = 0;
    const requestRender = () => {
        if (!frame && indexCount) {
            frame = requestAnimationFrame(() => {
                frame = 0;
                render();
            });
        }
    };

    const loadModel = async () => {
        const response = await fetch(canvas.dataset.model);

        if (!response.ok) {
            throw new Error(`Unable to load wireframe model: HTTP ${response.status}`);
        }

        const buffer = await response.arrayBuffer();
        const view = new DataView(buffer);
        const signature = String.fromCharCode(...new Uint8Array(buffer, 0, 4));
        const vertexCount = view.getUint32(4, true);
        const edgeCount = view.getUint32(8, true);
        const vertexByteLength = vertexCount * 3 * Int16Array.BYTES_PER_ELEMENT;
        const indexOffset = 12 + vertexByteLength;
        const expectedLength = indexOffset + edgeCount * 2 * Uint16Array.BYTES_PER_ELEMENT;

        if (signature !== 'SWF1' || buffer.byteLength !== expectedLength) {
            throw new Error('The Sunk Robotics wireframe model is invalid.');
        }

        const vertices = new Int16Array(buffer, 12, vertexCount * 3);
        const indices = new Uint16Array(buffer, indexOffset, edgeCount * 2);
        const vertexBuffer = gl.createBuffer();
        const indexBuffer = gl.createBuffer();

        gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
        gl.enableVertexAttribArray(positionLocation);
        gl.vertexAttribPointer(positionLocation, 3, gl.SHORT, true, 0, 0);

        // Edges that share vertices travel together, so contours stay intact.
        const parent = Uint32Array.from({ length: vertexCount }, (_, i) => i);
        const root = i => {
            while (parent[i] !== i) {
                parent[i] = parent[parent[i]];
                i = parent[i];
            }
            return i;
        };
        for (let i = 0; i < indices.length; i += 2) {
            parent[root(indices[i])] = root(indices[i + 1]);
        }
        const sums = new Map();
        for (let i = 0; i < vertexCount; i++) {
            const group = root(i);
            if (!sums.has(group)) sums.set(group, [0, 0, 0, 0]);
            const sum = sums.get(group);
            for (let axis = 0; axis < 3; axis++) sum[axis] += vertices[i * 3 + axis];
            sum[3]++;
        }
        const centers = new Int16Array(vertices.length);
        positions = Float32Array.from(vertices, value => Math.max(-1, value / 32767));
        explodeDirections = new Float32Array(vertices.length);
        for (let i = 0; i < vertexCount; i++) {
            const sum = sums.get(root(i));
            for (let axis = 0; axis < 3; axis++) centers[i * 3 + axis] = sum[axis] / sum[3];
            const offset = i * 3;
            const divisor = Math.max(32767 * 0.25, Math.hypot(centers[offset], centers[offset + 1], centers[offset + 2]));
            for (let axis = 0; axis < 3; axis++) explodeDirections[offset + axis] = centers[offset + axis] / divisor;
        }
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, centers, gl.STATIC_DRAW);
        gl.enableVertexAttribArray(centerLocation);
        gl.vertexAttribPointer(centerLocation, 3, gl.SHORT, true, 0, 0);

        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
        indexCount = indices.length;
        status.textContent = '';
        viewer.classList.add('is-ready');
        render();
    };

    const program = createProgram();
    positionLocation = gl.getAttribLocation(program, 'a_position');
    const centerLocation = gl.getAttribLocation(program, 'a_center');
    const explodeLocation = gl.getUniformLocation(program, 'u_explode');
    const panLocation = gl.getUniformLocation(program, 'u_pan');
    const zoomLocation = gl.getUniformLocation(program, 'u_zoom');
    yawLocation = gl.getUniformLocation(program, 'u_yaw');
    pitchLocation = gl.getUniformLocation(program, 'u_pitch');
    aspectLocation = gl.getUniformLocation(program, 'u_aspect');
    colorLocation = gl.getUniformLocation(program, 'u_color');

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    let drag;
    viewer.addEventListener('pointerdown', event => {
        if (!indexCount || drag || event.button > 1) return;
        if (event.pointerType === 'mouse') event.preventDefault();
        drag = { id: event.pointerId, x: event.clientX, y: event.clientY,
            pan: event.button === 1 ? !event.shiftKey : event.shiftKey };
        viewer.setPointerCapture(event.pointerId);
        viewer.classList.add('is-dragging');
    });
    viewer.addEventListener('pointermove', event => {
        if (drag?.id !== event.pointerId) return;
        const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
        drag.x = event.clientX;
        drag.y = event.clientY;
        if (drag.pan) {
            panX += 2 * dx / viewer.clientWidth;
            panY -= 2 * dy / viewer.clientHeight;
        } else {
            yaw += dx * 0.01;
            pitch = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, pitch + dy * 0.01));
        }
        requestRender();
    });
    viewer.addEventListener('lostpointercapture', () => {
        drag = null;
        viewer.classList.remove('is-dragging');
    });
    viewer.addEventListener('wheel', event => {
        if (!event.shiftKey || !indexCount) return;
        event.preventDefault();
        const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewer.clientHeight : 1;
        zoom = Math.max(0.4, Math.min(4, zoom * Math.exp(-(event.deltaY || event.deltaX) * unit * 0.002)));
        requestRender();
    }, { passive: false });

    window.addEventListener('scroll', requestRender, { passive: true });
    window.addEventListener('resize', requestRender);
    reduceMotion.addEventListener('change', requestRender);
    new ResizeObserver(requestRender).observe(viewer);
    new MutationObserver(requestRender).observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });
    canvas.addEventListener('transitionend', requestRender);

    loadModel().catch((error) => {
        status.textContent = 'MODEL UNAVAILABLE';
        console.error(error);
    });
});
