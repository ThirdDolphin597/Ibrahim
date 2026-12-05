function renderBlogPosts() {
    console.log('Rendering blog posts...');
    const blogContainer = document.querySelector('.blog-container');
    if (!blogContainer) {
        console.error('Blog container not found!');
        return;
    }
    console.log('Found blog container:', blogContainer);

    const getImageClass = (post) => {
        const classes = ['blog-image'];

        if (post.imageFit === 'contain') {
            classes.push('blog-image--contain');
        }

        if (post.imageRotation) {
            classes.push(`blog-image-rotate-${post.imageRotation}`);
        }

        return classes.join(' ');
    };

    const getImageStyle = (post) => [
        `--blog-image-position: ${post.imagePosition || '50% 50%'}`,
        `--blog-image-background: ${post.imageBackground || 'var(--section-bg)'}`
    ].join('; ');
    
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('project');
    const heading = document.getElementById('blog-heading');
    const navigation = document.getElementById('blog-navigation');
    if (slug !== null) {
        window.location.replace(`/blog-post?project=${encodeURIComponent(slug)}`);
        return;
    }
    const archived = params.get('view') === 'all';
    if (archived) {
        navigation.innerHTML = '<a href="/blog">Back to Blog</a>';
        heading.textContent = 'Original Post Archive';
        document.title = `${heading.textContent} - Ibrahim Ahmad`;
    }
    const posts = archived ? blogPosts : blogProjects.filter(post => !post.unlisted);
    const postUrl = post => post.slug ? `/blog-post?project=${post.slug}` : `/blog-post?id=${post.id}`;
    
    // Posts are already sorted by date (newest first) in blogPosts.js
    // Create featured post (latest/newest post - index 0)
    const featuredPost = posts[0];
    const featuredHTML = `
        <div class="col-12 mb-4">
            <a href="${postUrl(featuredPost)}" class="text-decoration-none">
                <div class="card border-0 shadow-sm blog-card-custom blog-card-featured blog-card-clickable">
                    <div class="blog-image-container">
                        <img src="/static/${featuredPost.image}" alt="${featuredPost.title}" class="${getImageClass(featuredPost)}" style="${getImageStyle(featuredPost)}">
                    </div>
                    <div class="card-body d-flex flex-column">
                        <small class="text-muted mb-2">${featuredPost.category} • ${featuredPost.date}</small>
                        <h2 class="card-title h3 mb-3">${featuredPost.title}</h2>
                        <p class="card-text text-muted">${featuredPost.description}</p>
                        <div class="mt-auto">
                            <span class="text-primary">Read more →</span>
                        </div>
                    </div>
                </div>
            </a>
        </div>
    `;
    
    // Create regular posts (remaining posts in descending date order)
    const regularPosts = posts.slice(1).map(post => `
        <div class="col-lg-4 col-md-6">
            <a href="${postUrl(post)}" class="text-decoration-none">
                <div class="card h-100 border-0 shadow-sm blog-card-custom blog-card-clickable">
                    <div class="blog-image-container">
                        <img src="/static/${post.image}" alt="${post.title}" class="${getImageClass(post)}" style="${getImageStyle(post)}">
                    </div>
                    <div class="card-body d-flex flex-column">
                        <small class="text-muted mb-2">${post.category} • ${post.date}</small>
                        <h3 class="card-title h5 mb-3">${post.title}</h3>
                        <p class="card-text text-muted">${post.description}</p>
                        <div class="mt-auto">
                            <span class="text-primary">Read more →</span>
                        </div>
                    </div>
                </div>
            </a>
        </div>
    `).join('');
    
    // Add all posts to the container
    blogContainer.innerHTML = featuredHTML + regularPosts;
}