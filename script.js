// Community Help Board JavaScript
class WeHelpApp {
    constructor() {
        this.posts = [];
        this.userPosts = [];
        this.privatePosts = [];
        this.archivedPosts = [];
        this.currentSection = 'hero';
        this.chatbotOpen = false;
        this.uploadedImages = [];
        this.currentUser = null;
        this.isLoggedIn = false;
        this.currentRegion = 'all';
        this.searchQuery = '';
        this.activeFilters = {};
        this.currentPostTab = 'public';
        this.selectedPrivateUsers = [];
        this.allUsers = [];
        this.fabOpen = false;
        this.messages = [];
        this.sentMessages = [];
        this.privateRequests = [];
        this.currentMessageTab = 'inbox';
        this.selectedMessage = null;
        this.composeSelectedUser = null;
        this.unreadMessageCount = 0;
        this.init();
    }

    init() {
        this.loadSampleData();
        this.renderPosts();
        this.bindEvents();
        console.log('Community Help Board initialized');
    }

    loadSampleData() {
        // Sample users for private messaging
        this.allUsers = [
            { id: 1, name: 'John Doe', email: 'john.doe@email.com', location: 'Downtown' },
            { id: 2, name: 'Sarah Miller', email: 'sarah.m@email.com', location: 'Westside' },
            { id: 3, name: 'Lisa Kim', email: 'lisa.k@email.com', location: 'North End' },
            { id: 4, name: 'Mike Rodriguez', email: 'mike.r@email.com', location: 'East Side' },
            { id: 5, name: 'Robert Thompson', email: 'robert.t@email.com', location: 'Central' },
            { id: 6, name: 'Emma Wilson', email: 'emma.w@email.com', location: 'Downtown' },
            { id: 7, name: 'David Chen', email: 'david.c@email.com', location: 'Westside' },
            { id: 8, name: 'Maria Garcia', email: 'maria.g@email.com', location: 'North End' }
        ];
        
        // Sample messages for demonstration
        this.loadSampleMessages();
        
        // Sample data for demonstration
        this.posts = [
            {
                id: 1,
                title: "Comfortable Sectional Sofa",
                category: "household",
                listingType: "sell",
                description: "Great condition sectional sofa, perfect for family room. Moving and need to sell quickly. Grey fabric, very comfortable.",
                urgency: "medium",
                contact: "john.doe@email.com",
                location: "Downtown",
                region: "downtown",
                datePosted: new Date('2024-01-15'),
                author: "John D.",
                price: 450,
                condition: "good",
                images: ['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400', 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400']
            },
            {
                id: 2,
                title: "Power Drill - DeWalt 20V",
                category: "household",
                listingType: "lend",
                description: "High-quality cordless drill available for lending. Perfect for small home projects. Includes battery and charger.",
                urgency: "low",
                contact: "(555) 123-4567",
                location: "Westside",
                region: "westside",
                datePosted: new Date('2024-01-14'),
                author: "Sarah M.",
                price: 0,
                condition: "excellent",
                images: ['https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=400']
            },
            {
                id: 3,
                title: "Looking to Borrow Camping Gear",
                category: "other",
                listingType: "borrow",
                description: "Planning a family camping trip and need to borrow a 4-person tent, sleeping bags, and camping stove. Will take great care of items!",
                urgency: "high",
                contact: "mom.help@email.com",
                location: "North End",
                region: "north-end",
                datePosted: new Date('2024-01-16'),
                author: "Lisa K.",
                price: 0
            },
            {
                id: 4,
                title: "iPhone 12 Pro - Excellent Condition",
                category: "technology",
                listingType: "sell",
                description: "iPhone 12 Pro, 128GB, Space Gray. Excellent condition with original box, charger, and screen protector applied since day one.",
                urgency: "low",
                contact: "(555) 987-6543",
                location: "East Side",
                region: "east-side",
                datePosted: new Date('2024-01-13'),
                author: "Mike R.",
                price: 650,
                condition: "excellent",
                images: ['https://images.unsplash.com/photo-1542838132-92c53300491e?w=400', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400', 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400']
            },
            {
                id: 5,
                title: "Help Moving Boxes This Weekend",
                category: "other",
                listingType: "help",
                description: "Moving to a new apartment this Saturday and need help carrying boxes from the 3rd floor. Should take about 2-3 hours. Pizza and drinks provided!",
                urgency: "medium",
                contact: "(555) 456-7890",
                location: "Central",
                region: "central",
                datePosted: new Date('2024-01-12'),
                author: "Robert T.",
                price: 0
            }
        ];
    }
    
    loadSampleMessages() {
        // Sample received messages (inbox)
        this.messages = [
            {
                id: 1,
                from: { id: 2, name: 'Sarah Miller', email: 'sarah.m@email.com', location: 'Westside' },
                to: 'current_user',
                subject: 'Interested in borrowing your power drill',
                type: 'borrow',
                message: 'Hi! I saw your power drill listing and would love to borrow it for a weekend project. I can pick it up on Friday and return it Sunday evening. Would that work for you?',
                timestamp: new Date('2024-01-20T14:30:00'),
                isRead: false,
                isUrgent: false,
                thread: [
                    {
                        id: 1,
                        sender: 'Sarah Miller',
                        message: 'Hi! I saw your power drill listing and would love to borrow it for a weekend project. I can pick it up on Friday and return it Sunday evening. Would that work for you?',
                        timestamp: new Date('2024-01-20T14:30:00'),
                        isOwn: false
                    }
                ]
            },
            {
                id: 2,
                from: { id: 4, name: 'Mike Rodriguez', email: 'mike.r@email.com', location: 'East Side' },
                to: 'current_user',
                subject: 'Camera equipment sharing',
                type: 'share',
                message: 'Hey there! I have some professional camera equipment that I rarely use. Would you be interested in a sharing arrangement? I have a Canon 5D Mark IV with several lenses.',
                timestamp: new Date('2024-01-19T16:45:00'),
                isRead: true,
                isUrgent: false,
                thread: [
                    {
                        id: 1,
                        sender: 'Mike Rodriguez',
                        message: 'Hey there! I have some professional camera equipment that I rarely use. Would you be interested in a sharing arrangement? I have a Canon 5D Mark IV with several lenses.',
                        timestamp: new Date('2024-01-19T16:45:00'),
                        isOwn: false
                    },
                    {
                        id: 2,
                        sender: 'You',
                        message: 'That sounds amazing! I do photography as a hobby and would love to try professional equipment. What kind of arrangement did you have in mind?',
                        timestamp: new Date('2024-01-19T17:15:00'),
                        isOwn: true
                    },
                    {
                        id: 3,
                        sender: 'Mike Rodriguez',
                        message: 'Perfect! How about we meet this weekend so you can check out the equipment? I\'m thinking we could do alternating weekends or based on our schedules.',
                        timestamp: new Date('2024-01-19T18:20:00'),
                        isOwn: false
                    }
                ]
            },
            {
                id: 3,
                from: { id: 3, name: 'Lisa Kim', email: 'lisa.k@email.com', location: 'North End' },
                to: 'current_user',
                subject: 'Urgent: Need help with moving',
                type: 'help',
                message: 'Hi! My moving truck arrives tomorrow morning and my helper canceled last minute. Could you help me move some boxes and furniture? I can pay $50 and provide lunch!',
                timestamp: new Date('2024-01-18T20:15:00'),
                isRead: false,
                isUrgent: true,
                thread: [
                    {
                        id: 1,
                        sender: 'Lisa Kim',
                        message: 'Hi! My moving truck arrives tomorrow morning and my helper canceled last minute. Could you help me move some boxes and furniture? I can pay $50 and provide lunch!',
                        timestamp: new Date('2024-01-18T20:15:00'),
                        isOwn: false
                    }
                ]
            },
            {
                id: 4,
                from: { id: 6, name: 'Emma Wilson', email: 'emma.w@email.com', location: 'Downtown' },
                to: 'current_user',
                subject: 'Party supplies sharing',
                type: 'general',
                message: 'Hi neighbor! I\'m organizing a community block party next month. Do you have any party supplies we could borrow? Tables, chairs, decorations, etc.? Happy to share what I have too!',
                timestamp: new Date('2024-01-17T11:30:00'),
                isRead: true,
                isUrgent: false,
                thread: [
                    {
                        id: 1,
                        sender: 'Emma Wilson',
                        message: 'Hi neighbor! I\'m organizing a community block party next month. Do you have any party supplies we could borrow? Tables, chairs, decorations, etc.? Happy to share what I have too!',
                        timestamp: new Date('2024-01-17T11:30:00'),
                        isOwn: false
                    }
                ]
            },
            {
                id: 5,
                from: { id: 7, name: 'David Chen', email: 'david.c@email.com', location: 'Westside' },
                to: 'current_user',
                subject: 'Gardening tools exchange',
                type: 'borrow',
                message: 'Hello! I noticed you have a nice garden. I have some specialized gardening tools (hedge trimmer, leaf blower) that I\'d be happy to lend in exchange for borrowing your rototiller sometime.',
                timestamp: new Date('2024-01-16T09:45:00'),
                isRead: true,
                isUrgent: false,
                thread: [
                    {
                        id: 1,
                        sender: 'David Chen',
                        message: 'Hello! I noticed you have a nice garden. I have some specialized gardening tools (hedge trimmer, leaf blower) that I\'d be happy to lend in exchange for borrowing your rototiller sometime.',
                        timestamp: new Date('2024-01-16T09:45:00'),
                        isOwn: false
                    }
                ]
            }
        ];
        
        // Sample sent messages
        this.sentMessages = [
            {
                id: 101,
                from: 'current_user',
                to: { id: 1, name: 'John Doe', email: 'john.doe@email.com', location: 'Downtown' },
                subject: 'Interested in your sectional sofa',
                type: 'borrow',
                message: 'Hi John! I saw your sectional sofa listing. Would you consider lending it for a house party next weekend? I can provide a security deposit and take great care of it.',
                timestamp: new Date('2024-01-20T10:15:00'),
                isRead: true,
                thread: [
                    {
                        id: 1,
                        sender: 'You',
                        message: 'Hi John! I saw your sectional sofa listing. Would you consider lending it for a house party next weekend? I can provide a security deposit and take great care of it.',
                        timestamp: new Date('2024-01-20T10:15:00'),
                        isOwn: true
                    }
                ]
            }
        ];
        
        // Sample private requests (exclusive sharing)
        this.privateRequests = [
            {
                id: 201,
                from: { id: 8, name: 'Maria Garcia', email: 'maria.g@email.com', location: 'North End' },
                to: 'current_user',
                subject: 'Private: Vintage guitar collection sharing',
                type: 'share',
                message: 'Hi! I have a collection of vintage guitars that I\'d like to share privately with fellow musicians. I saw your music equipment posts and thought you might be interested. These are valuable instruments, so I only share with trusted community members.',
                timestamp: new Date('2024-01-21T13:20:00'),
                isRead: false,
                isPrivate: true,
                thread: [
                    {
                        id: 1,
                        sender: 'Maria Garcia',
                        message: 'Hi! I have a collection of vintage guitars that I\'d like to share privately with fellow musicians. I saw your music equipment posts and thought you might be interested. These are valuable instruments, so I only share with trusted community members.',
                        timestamp: new Date('2024-01-21T13:20:00'),
                        isOwn: false
                    }
                ]
            },
            {
                id: 202,
                from: { id: 5, name: 'Robert Thompson', email: 'robert.t@email.com', location: 'Central' },
                to: 'current_user',
                subject: 'Private: Woodworking shop access',
                type: 'share',
                message: 'Hello! I have a fully equipped woodworking shop in my garage. I\'m looking for 2-3 responsible people to share access with. Monthly fee covers materials and maintenance. Interested?',
                timestamp: new Date('2024-01-19T08:30:00'),
                isRead: true,
                isPrivate: true,
                thread: [
                    {
                        id: 1,
                        sender: 'Robert Thompson',
                        message: 'Hello! I have a fully equipped woodworking shop in my garage. I\'m looking for 2-3 responsible people to share access with. Monthly fee covers materials and maintenance. Interested?',
                        timestamp: new Date('2024-01-19T08:30:00'),
                        isOwn: false
                    }
                ]
            },
            {
                id: 203,
                from: { id: 6, name: 'Emma Wilson', email: 'emma.w@email.com', location: 'Downtown' },
                to: 'current_user',
                subject: 'Private: Babysitting exchange circle',
                type: 'help',
                message: 'Hi! I\'m starting a private babysitting exchange with a few trusted families in the neighborhood. We take turns watching each other\'s kids for date nights, errands, etc. Would you like to join our circle?',
                timestamp: new Date('2024-01-18T15:45:00'),
                isRead: false,
                isPrivate: true,
                thread: [
                    {
                        id: 1,
                        sender: 'Emma Wilson',
                        message: 'Hi! I\'m starting a private babysitting exchange with a few trusted families in the neighborhood. We take turns watching each other\'s kids for date nights, errands, etc. Would you like to join our circle?',
                        timestamp: new Date('2024-01-18T15:45:00'),
                        isOwn: false
                    }
                ]
            }
        ];
        
        // Calculate unread count
        this.unreadMessageCount = this.messages.filter(m => !m.isRead).length + this.privateRequests.filter(m => !m.isRead).length;
    }

    bindEvents() {
        // Form submission
        const postForm = document.getElementById('post-form');
        if (postForm) {
            postForm.addEventListener('submit', (e) => this.submitPost(e));
        }
        
        // Image modal close on click outside
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('image-modal')) {
                this.closeImageModal();
            }
        });
        
        // Escape key to close image modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeImageModal();
            }
        });
    }

    showSection(sectionId) {
        // Hide all sections
        document.querySelectorAll('.section, .hero').forEach(section => {
            section.style.display = 'none';
        });
        
        // Show selected section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.style.display = 'block';
            this.currentSection = sectionId;
        }
        
        // Update navigation buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Re-render content based on section
        if (sectionId === 'browse') {
            this.renderPosts();
        } else if (sectionId === 'my-posts') {
            this.renderMyPosts();
        } else if (sectionId === 'profile') {
            this.loadProfileData();
            this.updateProfileStats();
        }
    }

    submitPost(event) {
        event.preventDefault();
        
        const form = event.target;
        const formData = new FormData(form);
        
        const listingType = document.getElementById('listing-type').value;
        const price = document.getElementById('price').value;
        const condition = document.getElementById('condition').value;
        
        const isPrivate = document.getElementById('private-listing').checked;
        const region = this.currentUser?.defaultRegion || 'downtown';
        
        const newPost = {
            id: Date.now(),
            title: formData.get('title') || document.getElementById('title').value,
            category: formData.get('category') || document.getElementById('category').value,
            listingType: listingType,
            description: formData.get('description') || document.getElementById('description').value,
            urgency: formData.get('urgency') || document.getElementById('urgency').value,
            contact: formData.get('contact') || document.getElementById('contact').value,
            location: formData.get('location') || document.getElementById('location').value,
            region: region,
            datePosted: new Date(),
            author: this.currentUser ? this.currentUser.name : "You",
            price: listingType === 'sell' ? parseFloat(price) || 0 : 0,
            condition: condition || null,
            images: [...this.uploadedImages],
            isPrivate: isPrivate,
            privateUsers: isPrivate ? [...this.selectedPrivateUsers] : []
        };
        
        // Validate required fields
        if (!newPost.title || !newPost.category || !newPost.description || !newPost.urgency || !newPost.contact || !listingType) {
            this.showMessage('Please fill in all required fields.', 'error');
            return;
        }
        
        // Validate price for sell listings
        if (listingType === 'sell' && (!price || parseFloat(price) <= 0)) {
            this.showMessage('Please enter a valid price for items you\'re selling.', 'error');
            return;
        }
        
        // Add to appropriate posts arrays
        if (isPrivate) {
            this.privatePosts.unshift(newPost);
        } else {
            this.posts.unshift(newPost);
            this.userPosts.unshift(newPost);
        }
        
        // Show loading state
        this.showLoadingState();
        
        // Simulate API call with timeout
        setTimeout(() => {
            this.hideLoadingState();
            
            // Show success message
            const postType = isPrivate ? 'private listing' : 'listing';
            this.showMessage(`Your ${postType} has been published successfully!`, 'success');
            
            // Reset form and clear images
            form.reset();
            this.uploadedImages = [];
            this.selectedPrivateUsers = [];
            document.getElementById('image-preview').innerHTML = '';
            document.getElementById('selected-users').innerHTML = '';
            document.getElementById('private-users').style.display = 'none';
            
            // Switch to browse section to show the new post
            setTimeout(() => {
                this.showSection('browse');
            }, 1500);
        }, 1500);
    }

    renderPosts(filteredPosts = null) {
        const postsGrid = document.getElementById('posts-grid');
        if (!postsGrid) return;
        
        const postsToRender = filteredPosts || this.posts;
        
        if (postsToRender.length === 0) {
            postsGrid.innerHTML = this.getEmptyState('No help requests found', 'Try adjusting your filters or check back later.');
            return;
        }
        
        postsGrid.innerHTML = postsToRender.map(post => this.createPostCard(post)).join('');
    }

    renderMyPosts() {
        const myPostsGrid = document.getElementById('my-posts-grid');
        if (!myPostsGrid) return;
        
        if (this.userPosts.length === 0) {
            myPostsGrid.innerHTML = this.getEmptyState('You haven\'t posted any requests yet', 'Click "Post Request" to share what you need help with.');
            return;
        }
        
        myPostsGrid.innerHTML = this.userPosts.map(post => this.createPostCard(post, true)).join('');
    }

    createPostCard(post, isOwn = false) {
        const urgencyClass = this.getUrgencyClass(post.urgency);
        const categoryDisplay = this.getCategoryDisplay(post.category);
        const timeAgo = this.getTimeAgo(post.datePosted);
        const imagesHtml = this.createImagesHtml(post.images, post.id);
        const listingBadge = this.getListingTypeBadge(post.listingType);
        const priceHtml = this.getPriceHtml(post);
        
        return `
            <div class="post-card ${urgencyClass}">
                <div class="post-header">
                    <div>
                        <h3 class="post-title">${this.escapeHtml(post.title)}</h3>
                        <div style="display: flex; gap: 0.5rem; margin-top: 0.5rem;">
                            ${listingBadge}
                            <span class="post-category">${categoryDisplay}</span>
                        </div>
                    </div>
                </div>
                ${imagesHtml}
                ${priceHtml}
                <p class="post-description">${this.escapeHtml(post.description)}</p>
                <div class="post-meta">
                    <div>
                        <span class="urgency-badge urgency-${post.urgency}">${post.urgency}</span>
                        ${post.location ? `<span> • ${this.escapeHtml(post.location)}</span>` : ''}
                    </div>
                    <span>${timeAgo}</span>
                </div>
                <div class="post-actions">
                    ${!isOwn ? `
                        <button class="btn-small btn-help" onclick="helpBoard.offerHelp(${post.id})">
                            <i class="fas fa-hand-holding-heart"></i> Offer Help
                        </button>
                        <button class="btn-small btn-contact" onclick="helpBoard.showContact(${post.id})">
                            <i class="fas fa-envelope"></i> Contact
                        </button>
                    ` : `
                        <button class="btn-small btn-contact" onclick="helpBoard.editPost(${post.id})">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="btn-small" style="background: #e74c3c; color: white;" onclick="helpBoard.deletePost(${post.id})">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    `}
                </div>
            </div>
        `;
    }

    getUrgencyClass(urgency) {
        switch (urgency) {
            case 'high': return 'urgent';
            case 'medium': return 'medium-urgency';
            case 'low': return 'low-urgency';
            default: return '';
        }
    }

    getCategoryDisplay(category) {
        const categoryMap = {
            'household': 'Household',
            'transportation': 'Transportation',
            'technology': 'Technology',
            'childcare': 'Childcare',
            'elderly-care': 'Elderly Care',
            'other': 'Other'
        };
        return categoryMap[category] || category;
    }
    
    getListingTypeBadge(listingType) {
        const typeMap = {
            'sell': { emoji: '🏷️', text: 'For Sale', class: 'listing-type-sell' },
            'lend': { emoji: '🤝', text: 'Lending', class: 'listing-type-lend' },
            'borrow': { emoji: '🙏', text: 'Wanted', class: 'listing-type-borrow' },
            'help': { emoji: '💭', text: 'Help', class: 'listing-type-help' }
        };
        
        const type = typeMap[listingType];
        if (!type) return '';
        
        return `<span class="listing-type-badge ${type.class}">${type.emoji} ${type.text}</span>`;
    }
    
    getPriceHtml(post) {
        if (!post.listingType) return '';
        
        if (post.listingType === 'sell' && post.price > 0) {
            const conditionBadge = post.condition ? `<span class="condition-badge">${post.condition}</span>` : '';
            return `
                <div class="post-price">
                    <span class="price-amount">$${post.price.toFixed(2)}</span>
                    ${conditionBadge}
                </div>
            `;
        } else if (post.listingType === 'lend') {
            return `<div class="post-price"><span class="price-amount free">Available for lending</span></div>`;
        } else if (post.listingType === 'borrow') {
            return `<div class="post-price"><span class="price-amount free">Looking to borrow</span></div>`;
        } else if (post.listingType === 'help') {
            return `<div class="post-price"><span class="price-amount free">Help needed</span></div>`;
        }
        
        return '';
    }

    getTimeAgo(date) {
        const now = new Date();
        const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
        
        if (diffInHours < 1) return 'Just now';
        if (diffInHours < 24) return `${diffInHours}h ago`;
        
        const diffInDays = Math.floor(diffInHours / 24);
        if (diffInDays < 7) return `${diffInDays}d ago`;
        
        return date.toLocaleDateString();
    }

    getEmptyState(title, message) {
        return `
            <div class="empty-state">
                <i class="fas fa-inbox"></i>
                <h3>${title}</h3>
                <p>${message}</p>
                <button class="btn-primary" onclick="helpBoard.showSection('post')">
                    <i class="fas fa-plus"></i>
                    Post a Request
                </button>
            </div>
        `;
    }

    filterPosts() {
        const categoryFilter = document.getElementById('category-filter').value;
        const urgencyFilter = document.getElementById('urgency-filter').value;
        
        let filteredPosts = [...this.posts];
        
        if (categoryFilter) {
            filteredPosts = filteredPosts.filter(post => post.category === categoryFilter);
        }
        
        if (urgencyFilter) {
            filteredPosts = filteredPosts.filter(post => post.urgency === urgencyFilter);
        }
        
        this.renderPosts(filteredPosts);
    }

    offerHelp(postId) {
        const post = this.posts.find(p => p.id === postId);
        if (post) {
            this.showMessage(`Thank you for offering to help with "${post.title}"! The contact information will be shared with both parties.`, 'success');
        }
    }

    showContact(postId) {
        const post = this.posts.find(p => p.id === postId);
        if (post) {
            alert(`Contact: ${post.contact}\n\nPlease reach out to discuss how you can help with: "${post.title}"`);
        }
    }

    editPost(postId) {
        this.showMessage('Edit functionality would open a modal with the post details for editing.', 'success');
    }

    deletePost(postId) {
        if (confirm('Are you sure you want to delete this post?')) {
            this.posts = this.posts.filter(p => p.id !== postId);
            this.userPosts = this.userPosts.filter(p => p.id !== postId);
            this.renderMyPosts();
            this.showMessage('Post deleted successfully.', 'success');
        }
    }

    showMessage(message, type = 'success') {
        // Remove existing messages
        document.querySelectorAll('.message').forEach(msg => msg.remove());
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-triangle'}"></i>
            ${message}
        `;
        
        // Find the target container
        const targetSection = document.querySelector('.section[style*="block"], .hero[style*="block"]') || 
                             document.querySelector('.section:not([style*="none"]), .hero:not([style*="none"])') ||
                             document.querySelector('.main .container');
        
        if (targetSection) {
            targetSection.insertBefore(messageDiv, targetSection.firstChild);
            
            // Auto-remove success messages after 5 seconds
            if (type === 'success') {
                setTimeout(() => {
                    messageDiv.remove();
                }, 5000);
            }
        }
    }

    createImagesHtml(images, postId) {
        if (!images || images.length === 0) {
            return '';
        }
        
        const imageCount = images.length;
        let gridClass = '';
        
        if (imageCount === 1) {
            gridClass = 'single';
        } else if (imageCount === 2) {
            gridClass = 'multiple';
        } else {
            gridClass = 'many';
        }
        
        let imagesHtml = `<div class="post-images"><div class="post-images-grid ${gridClass}">`;
        
        images.forEach((image, index) => {
            if (index < 3) {
                const overlayClass = index === 2 && imageCount > 3 ? 'more-images-overlay' : '';
                const dataCount = index === 2 && imageCount > 3 ? `data-count="${imageCount - 3}"` : '';
                imagesHtml += `<img src="${image}" alt="Post image ${index + 1}" 
                    class="${overlayClass}" ${dataCount}
                    onclick="helpBoard.openImageModal('${image}', ${postId})">`;
            }
        });
        
        imagesHtml += '</div></div>';
        return imagesHtml;
    }
    
    handleImageUpload(event) {
        const files = Array.from(event.target.files);
        
        // Limit to 5 images total
        const remainingSlots = 5 - this.uploadedImages.length;
        const filesToProcess = files.slice(0, remainingSlots);
        
        if (files.length > remainingSlots) {
            this.showMessage(`You can only upload ${remainingSlots} more image(s). Maximum 5 images allowed.`, 'error');
        }
        
        filesToProcess.forEach(file => {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    this.uploadedImages.push(e.target.result);
                    this.renderImagePreview();
                };
                reader.readAsDataURL(file);
            }
        });
        
        // Reset file input
        event.target.value = '';
    }
    
    renderImagePreview() {
        const preview = document.getElementById('image-preview');
        preview.innerHTML = this.uploadedImages.map((image, index) => `
            <div class="image-preview-item">
                <img src="${image}" alt="Preview ${index + 1}">
                <button class="remove-image" onclick="helpBoard.removeUploadedImage(${index})">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `).join('');
    }
    
    removeUploadedImage(index) {
        this.uploadedImages.splice(index, 1);
        this.renderImagePreview();
    }
    
    openImageModal(imageSrc, postId) {
        // Create modal if it doesn't exist
        let modal = document.getElementById('image-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'image-modal';
            modal.className = 'image-modal';
            modal.innerHTML = `
                <button class="image-modal-close" onclick="helpBoard.closeImageModal()">
                    <i class="fas fa-times"></i>
                </button>
                <img id="modal-image" src="" alt="Full size image">
            `;
            document.body.appendChild(modal);
        }
        
        document.getElementById('modal-image').src = imageSrc;
        modal.classList.add('active');
    }
    
    closeImageModal() {
        const modal = document.getElementById('image-modal');
        if (modal) {
            modal.classList.remove('active');
        }
    }
    
    // AI Chatbot functionality
    toggleChatbot() {
        const container = document.getElementById('chatbot-container');
        const toggle = document.getElementById('chatbot-toggle');
        
        this.chatbotOpen = !this.chatbotOpen;
        
        if (this.chatbotOpen) {
            container.classList.add('active');
            toggle.style.display = 'none';
        } else {
            container.classList.remove('active');
            toggle.style.display = 'flex';
        }
    }
    
    handleChatKeyPress(event) {
        if (event.key === 'Enter') {
            this.sendChatMessage();
        }
    }
    
    sendChatMessage() {
        const input = document.getElementById('chatbot-input');
        const message = input.value.trim();
        
        if (!message) return;
        
        // Add user message
        this.addChatMessage(message, 'user');
        
        // Clear input
        input.value = '';
        
        // Show typing indicator
        this.showTypingIndicator();
        
        // Generate AI response after a delay
        setTimeout(() => {
            this.removeTypingIndicator();
            const response = this.generateAIResponse(message);
            this.addChatMessage(response, 'bot');
        }, 1000 + Math.random() * 2000);
    }
    
    addChatMessage(message, sender) {
        const messagesContainer = document.getElementById('chatbot-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `chatbot-message ${sender}-message`;
        
        const avatar = sender === 'bot' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';
        
        messageDiv.innerHTML = `
            <div class="message-avatar">
                ${avatar}
            </div>
            <div class="message-content">
                <p>${message}</p>
            </div>
        `;
        
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    showTypingIndicator() {
        const messagesContainer = document.getElementById('chatbot-messages');
        const typingDiv = document.createElement('div');
        typingDiv.className = 'chatbot-message bot-message';
        typingDiv.id = 'typing-indicator';
        
        typingDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        `;
        
        messagesContainer.appendChild(typingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    removeTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }
    
    generateAIResponse(userMessage) {
        const message = userMessage.toLowerCase();
        
        // Category suggestions
        if (message.includes('category') || message.includes('what category')) {
            return "I can help you choose the right category! Here are our categories:<br><br>" +
                   "🏠 <strong>Household</strong> - cleaning, repairs, gardening<br>" +
                   "🚗 <strong>Transportation</strong> - rides, moving help<br>" +
                   "💻 <strong>Technology</strong> - computer help, setup<br>" +
                   "👶 <strong>Childcare</strong> - babysitting, pickup<br>" +
                   "👴 <strong>Elderly Care</strong> - companionship, errands<br>" +
                   "📦 <strong>Other</strong> - anything else<br><br>" +
                   "What type of help do you need?";
        }
        
        // Description help
        if (message.includes('description') || message.includes('write') || message.includes('how to describe')) {
            return "Here are tips for writing a great description:<br><br>" +
                   "✅ Be specific about what you need<br>" +
                   "✅ Mention any time constraints<br>" +
                   "✅ Include relevant details (size, location, etc.)<br>" +
                   "✅ Add photos if possible<br>" +
                   "✅ Be clear about your availability<br><br>" +
                   "Example: \"Need help moving a large couch from 2nd floor apartment to moving truck on Saturday morning. Heavy item, requires 2-3 strong people.\"";
        }
        
        // Navigation help
        if (message.includes('how to') || message.includes('navigate') || message.includes('use')) {
            return "Here's how to use the Community Help Board:<br><br>" +
                   "🔍 <strong>Browse Requests</strong> - See what help people need<br>" +
                   "➕ <strong>Post Request</strong> - Ask for help with something<br>" +
                   "👤 <strong>My Posts</strong> - Manage your requests<br><br>" +
                   "You can filter requests by category and urgency level. Click \"Offer Help\" or \"Contact\" on any post to connect with people!";
        }
        
        // Photo help
        if (message.includes('photo') || message.includes('image') || message.includes('picture')) {
            return "Great question about photos! Here's what you should know:<br><br>" +
                   "📸 You can upload up to 5 images per request<br>" +
                   "✅ Supported formats: JPG, PNG, GIF<br>" +
                   "💡 Photos help people understand what you need<br>" +
                   "🎯 Show the item, location, or problem clearly<br><br>" +
                   "Click the camera area in the form to add photos. They really help people decide if they can assist you!";
        }
        
        // Safety and guidelines
        if (message.includes('safe') || message.includes('guideline') || message.includes('rule')) {
            return "Safety is our priority! Here are our community guidelines:<br><br>" +
                   "🛡️ Meet in public places when possible<br>" +
                   "🤝 Be respectful and honest in all interactions<br>" +
                   "📱 Keep initial contact through the platform<br>" +
                   "⭐ Build trust through completed helps<br>" +
                   "🚫 Report any inappropriate behavior<br><br>" +
                   "Remember: Trust your instincts and prioritize your safety!";
        }
        
        // Contact/communication
        if (message.includes('contact') || message.includes('reach') || message.includes('communicate')) {
            return "Here's how communication works:<br><br>" +
                   "1. Click \"Contact\" on any help request<br>" +
                   "2. You'll see the person's preferred contact method<br>" +
                   "3. Reach out to discuss details<br>" +
                   "4. Arrange meeting times and locations<br><br>" +
                   "💡 Tip: Be clear about your availability and any special requirements when you first contact someone!";
        }
        
        // Urgency levels
        if (message.includes('urgent') || message.includes('priority') || message.includes('urgency')) {
            return "Our urgency levels help prioritize requests:<br><br>" +
                   "🟢 <strong>Low</strong> - Can wait, flexible timing<br>" +
                   "🟡 <strong>Medium</strong> - Needed within a week<br>" +
                   "🔴 <strong>High</strong> - Urgent, needed ASAP<br><br>" +
                   "Choose the level that best matches your timeline. High urgency requests appear first in the list!";
        }
        
        // General greeting responses
        if (message.includes('hello') || message.includes('hi') || message.includes('help') || message.includes('assist')) {
            return "Hello! I'm here to help you navigate the Community Help Board. I can assist with:<br><br>" +
                   "🎯 Choosing the right category for your request<br>" +
                   "✍️ Writing effective descriptions<br>" +
                   "📸 Adding photos to your posts<br>" +
                   "🛡️ Understanding community guidelines<br>" +
                   "🔍 Finding and responding to help requests<br><br>" +
                   "What would you like help with today?";
        }
        
        // Default response for unrecognized input
        const responses = [
            "I'm here to help! You can ask me about posting requests, choosing categories, writing descriptions, or navigating the platform. What would you like to know?",
            "Great question! I can help you with categories, writing tips, safety guidelines, or how to use different features. What specific help do you need?",
            "I'd be happy to assist! Whether you need help with posting, browsing requests, or understanding how the platform works, just let me know what you're looking for.",
            "I'm your Community Help Assistant! I can guide you through posting requests, finding help, or answer questions about our community guidelines. How can I help?"
        ];
        
        return responses[Math.floor(Math.random() * responses.length)];
    }
    
    // Authentication Methods
    showLoginModal() {
        this.closeModal('signup-modal');
        document.getElementById('login-modal').classList.add('active');
    }
    
    showSignupModal() {
        this.closeModal('login-modal');
        document.getElementById('signup-modal').classList.add('active');
    }
    
    closeModal(modalId) {
        document.getElementById(modalId).classList.remove('active');
    }
    
    switchToSignup() {
        this.closeModal('login-modal');
        this.showSignupModal();
    }
    
    switchToLogin() {
        this.closeModal('signup-modal');
        this.showLoginModal();
    }
    
    login(event) {
        event.preventDefault();
        
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        
        // Simulate login (in real app, this would call your backend)
        if (email && password) {
            this.currentUser = {
                id: 1,
                name: 'John Doe',
                email: email,
                location: 'Downtown'
            };
            
            this.isLoggedIn = true;
            this.updateAuthUI();
            this.closeModal('login-modal');
            this.showMessage('Welcome back! You are now logged in.', 'success');
            
            // Clear form
            document.getElementById('login-form').reset();
        }
    }
    
    signup(event) {
        event.preventDefault();
        
        const firstName = document.getElementById('signup-firstname').value;
        const lastName = document.getElementById('signup-lastname').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;
        const termsAccepted = document.getElementById('terms-checkbox').checked;
        
        if (!termsAccepted) {
            this.showMessage('Please accept the Terms of Service and Privacy Policy.', 'error');
            return;
        }
        
        // Simulate signup (in real app, this would call your backend)
        if (firstName && lastName && email && password) {
            this.currentUser = {
                id: Date.now(),
                name: `${firstName} ${lastName}`,
                email: email,
                location: document.getElementById('signup-location').value || 'Not specified'
            };
            
            this.isLoggedIn = true;
        this.updateAuthUI();
        this.updateProfileStats();
        this.showSection('browse');
        this.showMessage(`Welcome to We Help, ${firstName}! Your account has been created.`, 'success');
            
            // Clear form
            document.getElementById('signup-form').reset();
        }
    }
    
    logout() {
        this.currentUser = null;
        this.isLoggedIn = false;
        this.updateAuthUI();
        this.showMessage('You have been logged out successfully.', 'success');
    }
    
    updateAuthUI() {
        const authButtons = document.getElementById('auth-buttons');
        const userMenu = document.getElementById('user-menu');
        const userName = document.getElementById('user-name');
        
        if (this.isLoggedIn && this.currentUser) {
            authButtons.style.display = 'none';
            userMenu.style.display = 'flex';
            userName.textContent = this.currentUser.name;
        } else {
            authButtons.style.display = 'flex';
            userMenu.style.display = 'none';
        }
    }
    
    // Form handling methods
    handleListingTypeChange() {
        const listingType = document.getElementById('listing-type').value;
        const priceGroup = document.getElementById('price-group');
        const conditionField = document.getElementById('condition');
        const conditionLabel = document.getElementById('condition-label');
        const submitText = document.getElementById('submit-text');
        const priceInput = document.getElementById('price');
        
        // Show/hide price field
        if (listingType === 'sell') {
            priceGroup.style.display = 'block';
            priceInput.required = true;
            conditionField.style.display = 'block';
            conditionLabel.style.display = 'block';
            conditionField.required = true;
        } else {
            priceGroup.style.display = 'none';
            priceInput.required = false;
            conditionField.style.display = 'none';
            conditionLabel.style.display = 'none';
            conditionField.required = false;
        }
        
        // Update submit button text
        const submitTexts = {
            'sell': 'List for Sale',
            'lend': 'Offer to Lend',
            'borrow': 'Post Wanted',
            'help': 'Request Help'
        };
        
        submitText.textContent = submitTexts[listingType] || 'List Item';
    }
    
    showTerms() {
        alert('Terms of Service\n\nBy using We Help, you agree to:\n\n1. Be respectful and honest in all interactions\n2. Meet safety guidelines when meeting others\n3. Only post legitimate items and requests\n4. Respect others\' property when borrowing\n5. Report any inappropriate behavior\n\nFull terms available at wehelp.com/terms');
    }
    
    showPrivacy() {
        alert('Privacy Policy\n\nWe protect your privacy by:\n\n1. Only sharing contact info when you choose to\n2. Not selling your data to third parties\n3. Storing data securely\n4. Letting you delete your account anytime\n5. Being transparent about data usage\n\nFull privacy policy available at wehelp.com/privacy');
    }
    
    // Search and Filter Methods
    handleSearch() {
        this.searchQuery = document.getElementById('global-search').value.toLowerCase();
        this.applyFilters();
    }
    
    handleRegionChange() {
        this.currentRegion = document.getElementById('region-select').value;
        this.applyFilters();
    }
    
    quickFilter(type) {
        // Toggle active state on filter buttons
        document.querySelectorAll('.filter-btn[data-type]').forEach(btn => {
            btn.classList.remove('active');
        });
        
        const activeBtn = document.querySelector(`[data-type="${type}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }
        
        this.activeFilters.listingType = type;
        this.applyFilters();
    }
    
    toggleAdvancedFilters() {
        const advancedFilters = document.getElementById('advanced-filters');
        const isVisible = advancedFilters.style.display === 'block';
        advancedFilters.style.display = isVisible ? 'none' : 'block';
        
        const toggleBtn = document.querySelector('.advanced-toggle');
        toggleBtn.classList.toggle('active', !isVisible);
    }
    
    clearFilters() {
        // Clear all filter inputs
        document.getElementById('global-search').value = '';
        document.getElementById('region-select').value = 'all';
        document.getElementById('price-min').value = '';
        document.getElementById('price-max').value = '';
        document.getElementById('distance-filter').value = 'all';
        document.getElementById('condition-filter').value = 'all';
        document.getElementById('date-filter').value = 'all';
        
        // Clear active filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Reset filter state
        this.searchQuery = '';
        this.currentRegion = 'all';
        this.activeFilters = {};
        
        this.renderPosts();
    }
    
    applyFilters() {
        let filteredPosts = [...this.posts];
        
        // Text search
        if (this.searchQuery) {
            filteredPosts = filteredPosts.filter(post => 
                post.title.toLowerCase().includes(this.searchQuery) ||
                post.description.toLowerCase().includes(this.searchQuery) ||
                post.category.toLowerCase().includes(this.searchQuery)
            );
        }
        
        // Region filter
        if (this.currentRegion !== 'all') {
            filteredPosts = filteredPosts.filter(post => post.region === this.currentRegion);
        }
        
        // Listing type filter
        if (this.activeFilters.listingType) {
            filteredPosts = filteredPosts.filter(post => post.listingType === this.activeFilters.listingType);
        }
        
        // Price range filter
        const priceMin = parseFloat(document.getElementById('price-min')?.value) || 0;
        const priceMax = parseFloat(document.getElementById('price-max')?.value) || Infinity;
        if (priceMin > 0 || priceMax < Infinity) {
            filteredPosts = filteredPosts.filter(post => {
                const price = post.price || 0;
                return price >= priceMin && price <= priceMax;
            });
        }
        
        // Condition filter
        const conditionFilter = document.getElementById('condition-filter')?.value;
        if (conditionFilter && conditionFilter !== 'all') {
            filteredPosts = filteredPosts.filter(post => post.condition === conditionFilter);
        }
        
        // Date filter
        const dateFilter = document.getElementById('date-filter')?.value;
        if (dateFilter && dateFilter !== 'all') {
            const now = new Date();
            const filterDate = new Date();
            
            switch (dateFilter) {
                case 'today':
                    filterDate.setHours(0, 0, 0, 0);
                    break;
                case 'week':
                    filterDate.setDate(now.getDate() - 7);
                    break;
                case 'month':
                    filterDate.setDate(now.getDate() - 30);
                    break;
            }
            
            filteredPosts = filteredPosts.filter(post => post.datePosted >= filterDate);
        }
        
        this.renderPosts(filteredPosts);
    }
    
    // Private Messaging Methods
    searchUsers() {
        const query = document.getElementById('user-search').value.toLowerCase();
        if (!query) {
            document.getElementById('user-results').innerHTML = '';
            return;
        }
        
        const matchedUsers = this.allUsers.filter(user => 
            user.name.toLowerCase().includes(query) || 
            user.email.toLowerCase().includes(query)
        ).filter(user => !this.selectedPrivateUsers.find(selected => selected.id === user.id));
        
        const resultsHtml = matchedUsers.map(user => `
            <div class="user-result" onclick="helpBoard.selectUser(${user.id})">
                <div class="user-avatar-small">
                    ${user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                    <div style="font-weight: 500;">${user.name}</div>
                    <div style="font-size: 0.85rem; color: #666;">${user.email} • ${user.location}</div>
                </div>
            </div>
        `).join('');
        
        document.getElementById('user-results').innerHTML = resultsHtml;
    }
    
    selectUser(userId) {
        const user = this.allUsers.find(u => u.id === userId);
        if (user && !this.selectedPrivateUsers.find(selected => selected.id === userId)) {
            this.selectedPrivateUsers.push(user);
            this.renderSelectedUsers();
            document.getElementById('user-search').value = '';
            document.getElementById('user-results').innerHTML = '';
        }
    }
    
    removeSelectedUser(userId) {
        this.selectedPrivateUsers = this.selectedPrivateUsers.filter(user => user.id !== userId);
        this.renderSelectedUsers();
    }
    
    renderSelectedUsers() {
        const selectedHtml = this.selectedPrivateUsers.map(user => `
            <div class="selected-user">
                ${user.name}
                <span class="remove" onclick="helpBoard.removeSelectedUser(${user.id})">×</span>
            </div>
        `).join('');
        
        document.getElementById('selected-users').innerHTML = selectedHtml;
    }
    
    // Post Tab Management
    switchPostTab(tab) {
        this.currentPostTab = tab;
        
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        event.target.classList.add('active');
        
        // Render appropriate posts
        switch (tab) {
            case 'public':
                this.renderMyPosts(this.userPosts);
                break;
            case 'private':
                this.renderMyPosts(this.privatePosts);
                break;
            case 'archived':
                this.renderMyPosts(this.archivedPosts);
                break;
        }
    }
    
    renderMyPosts(posts = null) {
        const postsToRender = posts || this.userPosts;
        const myPostsGrid = document.getElementById('my-posts-grid');
        
        if (!myPostsGrid) return;
        
        if (postsToRender.length === 0) {
            const tabName = this.currentPostTab === 'public' ? 'public posts' : 
                           this.currentPostTab === 'private' ? 'private posts' : 'archived posts';
            myPostsGrid.innerHTML = this.getEmptyState(`No ${tabName} yet`, `Start by creating some listings to see them here.`);
            return;
        }
        
        myPostsGrid.innerHTML = postsToRender.map(post => this.createPostCard(post, true)).join('');
    }
    
    // Profile Management
    updateProfile(event) {
        event.preventDefault();
        
        if (!this.currentUser) {
            this.showMessage('Please log in to update your profile.', 'error');
            return;
        }
        
        // Get form values
        const firstName = document.getElementById('profile-firstname').value;
        const lastName = document.getElementById('profile-lastname').value;
        const email = document.getElementById('profile-email').value;
        const phone = document.getElementById('profile-phone').value;
        const location = document.getElementById('profile-location').value;
        const bio = document.getElementById('profile-bio').value;
        
        // Update user object
        this.currentUser.name = `${firstName} ${lastName}`;
        this.currentUser.email = email;
        this.currentUser.phone = phone;
        this.currentUser.location = location;
        this.currentUser.bio = bio;
        
        // Update preferences
        this.currentUser.defaultRegion = document.getElementById('default-region').value;
        this.currentUser.searchRadius = document.getElementById('search-radius').value;
        this.currentUser.emailNotifications = document.getElementById('email-notifications').checked;
        this.currentUser.locationSharing = document.getElementById('location-sharing').checked;
        this.currentUser.autoArchive = document.getElementById('auto-archive').checked;
        this.currentUser.profileVisibility = document.getElementById('profile-visibility').value;
        
        this.updateAuthUI();
        this.updateProfileStats();
        this.showMessage('Profile updated successfully!', 'success');
    }
    
    loadProfileData() {
        if (!this.currentUser) return;
        
        // Load personal information
        const [firstName, lastName] = this.currentUser.name.split(' ');
        document.getElementById('profile-firstname').value = firstName || '';
        document.getElementById('profile-lastname').value = lastName || '';
        document.getElementById('profile-email').value = this.currentUser.email || '';
        document.getElementById('profile-phone').value = this.currentUser.phone || '';
        document.getElementById('profile-location').value = this.currentUser.location || '';
        document.getElementById('profile-bio').value = this.currentUser.bio || '';
        
        // Load preferences
        document.getElementById('default-region').value = this.currentUser.defaultRegion || 'downtown';
        document.getElementById('search-radius').value = this.currentUser.searchRadius || '10';
        document.getElementById('email-notifications').checked = this.currentUser.emailNotifications !== false;
        document.getElementById('location-sharing').checked = this.currentUser.locationSharing || false;
        document.getElementById('auto-archive').checked = this.currentUser.autoArchive || false;
        document.getElementById('profile-visibility').value = this.currentUser.profileVisibility || 'public';
    }
    
    updateProfileStats() {
        const totalListings = this.userPosts.length + this.privatePosts.length + this.archivedPosts.length;
        const activeListings = this.userPosts.length + this.privatePosts.length;
        const memberSince = this.currentUser?.joinDate ? new Date(this.currentUser.joinDate).getFullYear() : new Date().getFullYear();
        
        document.getElementById('total-listings').textContent = totalListings;
        document.getElementById('active-listings').textContent = activeListings;
        document.getElementById('member-since').textContent = memberSince;
    }
    
    changeAvatar() {
        this.showMessage('Avatar upload functionality would integrate with image storage service.', 'success');
    }
    
    changePassword() {
        const newPassword = prompt('Enter new password (minimum 6 characters):');
        if (newPassword && newPassword.length >= 6) {
            this.showMessage('Password changed successfully!', 'success');
        } else if (newPassword) {
            this.showMessage('Password must be at least 6 characters long.', 'error');
        }
    }
    
    deleteAccount() {
        if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
            if (confirm('This will permanently delete all your listings and data. Continue?')) {
                this.logout();
                this.userPosts = [];
                this.privatePosts = [];
                this.archivedPosts = [];
                this.showMessage('Account deleted successfully.', 'success');
            }
        }
    }
    
    cancelProfileEdit() {
        this.loadProfileData();
        this.showMessage('Changes cancelled.', 'success');
    }
    
    // Enhanced form handling
    handlePrivateListingToggle() {
        const isPrivate = document.getElementById('private-listing').checked;
        const privateUsersSection = document.getElementById('private-users');
        privateUsersSection.style.display = isPrivate ? 'block' : 'none';
        
        if (!isPrivate) {
            this.selectedPrivateUsers = [];
            this.renderSelectedUsers();
        }
    }
    
    // FAB (Floating Action Button) Methods
    toggleFAB() {
        this.fabOpen = !this.fabOpen;
        const fabMain = document.getElementById('fab-main');
        const fabOptions = document.getElementById('fab-options');
        const fabIcon = document.getElementById('fab-icon');
        
        if (this.fabOpen) {
            fabMain.classList.add('active');
            fabOptions.classList.add('active');
            fabIcon.style.transform = 'rotate(45deg)';
        } else {
            fabMain.classList.remove('active');
            fabOptions.classList.remove('active');
            fabIcon.style.transform = 'rotate(0deg)';
        }
    }
    
    closeFAB() {
        this.fabOpen = false;
        const fabMain = document.getElementById('fab-main');
        const fabOptions = document.getElementById('fab-options');
        const fabIcon = document.getElementById('fab-icon');
        
        fabMain.classList.remove('active');
        fabOptions.classList.remove('active');
        fabIcon.style.transform = 'rotate(0deg)';
    }
    
    // Enhanced form submission with loading state
    showLoadingState() {
        const submitBtn = document.getElementById('submit-btn');
        const btnContent = submitBtn.querySelector('.btn-content');
        const btnLoading = document.getElementById('submit-loading');
        
        btnContent.style.display = 'none';
        btnLoading.style.display = 'flex';
        submitBtn.disabled = true;
    }
    
    hideLoadingState() {
        const submitBtn = document.getElementById('submit-btn');
        const btnContent = submitBtn.querySelector('.btn-content');
        const btnLoading = document.getElementById('submit-loading');
        
        btnContent.style.display = 'flex';
        btnLoading.style.display = 'none';
        submitBtn.disabled = false;
    }
    
    // Messaging Methods
    switchMessageTab(tab) {
        this.currentMessageTab = tab;
        
        // Update tab buttons
        document.querySelectorAll('.message-tab').forEach(btn => btn.classList.remove('active'));
        event.target.classList.add('active');
        
        // Render appropriate messages
        this.renderMessageList();
        
        // Clear current message view
        this.selectedMessage = null;
        document.getElementById('message-placeholder').style.display = 'flex';
        document.getElementById('message-thread').style.display = 'none';
    }
    
    renderMessageList() {
        const messageList = document.getElementById('message-list');
        let messages = [];
        
        switch (this.currentMessageTab) {
            case 'inbox':
                messages = this.messages;
                break;
            case 'sent':
                messages = this.sentMessages;
                break;
            case 'private-requests':
                messages = this.privateRequests;
                break;
        }
        
        if (messages.length === 0) {
            messageList.innerHTML = '<div class="empty-state"><p>No messages found</p></div>';
            return;
        }
        
        const messagesHtml = messages.map(message => this.createMessageItem(message)).join('');
        messageList.innerHTML = messagesHtml;
        
        // Update counts
        this.updateMessageCounts();
    }
    
    createMessageItem(message) {
        const timeAgo = this.getTimeAgo(message.timestamp);
        const isUnread = !message.isRead;
        const isUrgent = message.isUrgent;
        const isPrivate = message.isPrivate;
        
        const otherUser = message.from === 'current_user' ? message.to : message.from;
        const senderName = message.from === 'current_user' ? 'You' : otherUser.name;
        
        return `
            <div class="message-item ${isUnread ? 'unread' : ''}" onclick="helpBoard.selectMessage(${message.id})">
                <div class="message-header">
                    <span class="message-sender">${senderName}</span>
                    <span class="message-time">${timeAgo}</span>
                </div>
                <div class="message-subject">
                    ${isUrgent ? '🚨 ' : ''}${isPrivate ? '🔒 ' : ''}${this.escapeHtml(message.subject)}
                </div>
                <div class="message-preview">${this.escapeHtml(message.message)}</div>
                <div class="message-type-badge message-type-${message.type}">
                    ${this.getMessageTypeIcon(message.type)} ${this.getMessageTypeText(message.type)}
                </div>
            </div>
        `;
    }
    
    getMessageTypeIcon(type) {
        const icons = {
            'borrow': '🙏',
            'share': '🤝',
            'help': '💭',
            'general': '💬'
        };
        return icons[type] || '💬';
    }
    
    getMessageTypeText(type) {
        const texts = {
            'borrow': 'Want to Borrow',
            'share': 'Want to Share',
            'help': 'Need Help',
            'general': 'General'
        };
        return texts[type] || 'General';
    }
    
    selectMessage(messageId) {
        // Find message across all arrays
        let message = this.messages.find(m => m.id === messageId) ||
                     this.sentMessages.find(m => m.id === messageId) ||
                     this.privateRequests.find(m => m.id === messageId);
        
        if (!message) return;
        
        this.selectedMessage = message;
        
        // Mark as read if it's unread
        if (!message.isRead && message.from !== 'current_user') {
            message.isRead = true;
            this.unreadMessageCount = Math.max(0, this.unreadMessageCount - 1);
            this.updateMessageCounts();
            this.updateMessageNotification();
        }
        
        // Update UI
        document.querySelectorAll('.message-item').forEach(item => item.classList.remove('active'));
        event.target.closest('.message-item').classList.add('active');
        
        // Show message thread
        this.renderMessageThread(message);
    }
    
    renderMessageThread(message) {
        const otherUser = message.from === 'current_user' ? message.to : message.from;
        
        // Update thread header
        document.getElementById('thread-user-name').textContent = otherUser.name;
        document.getElementById('thread-user-location').textContent = otherUser.location;
        
        // Render messages in thread
        const threadMessages = document.getElementById('thread-messages');
        const messagesHtml = message.thread.map(msg => this.createThreadMessage(msg)).join('');
        threadMessages.innerHTML = messagesHtml;
        
        // Show thread, hide placeholder
        document.getElementById('message-placeholder').style.display = 'none';
        document.getElementById('message-thread').style.display = 'flex';
        
        // Scroll to bottom
        threadMessages.scrollTop = threadMessages.scrollHeight;
    }
    
    createThreadMessage(message) {
        const timeFormatted = message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const avatarLetter = message.sender.charAt(0).toUpperCase();
        
        return `
            <div class="thread-message ${message.isOwn ? 'own' : ''}">
                <div class="thread-message-avatar">
                    ${avatarLetter}
                </div>
                <div class="thread-message-content">
                    <div class="thread-message-header">
                        <span class="thread-message-sender">${message.sender}</span>
                        <span class="thread-message-time">${timeFormatted}</span>
                    </div>
                    <div class="thread-message-text">${this.escapeHtml(message.message)}</div>
                </div>
            </div>
        `;
    }
    
    sendReply() {
        const replyText = document.getElementById('reply-message').value.trim();
        if (!replyText || !this.selectedMessage) return;
        
        const newMessage = {
            id: Date.now(),
            sender: 'You',
            message: replyText,
            timestamp: new Date(),
            isOwn: true
        };
        
        this.selectedMessage.thread.push(newMessage);
        
        // Re-render thread
        this.renderMessageThread(this.selectedMessage);
        
        // Clear reply box
        document.getElementById('reply-message').value = '';
        
        this.showMessage('Reply sent!', 'success');
    }
    
    attachFile() {
        this.showMessage('File attachment feature would be implemented with cloud storage integration.', 'success');
    }
    
    viewUserProfile() {
        if (this.selectedMessage) {
            const otherUser = this.selectedMessage.from === 'current_user' ? this.selectedMessage.to : this.selectedMessage.from;
            this.showMessage(`Profile view for ${otherUser.name} would open here.`, 'success');
        }
    }
    
    // Compose Message Methods
    showComposeMessage() {
        document.getElementById('compose-modal').classList.add('active');
    }
    
    searchUsersForCompose() {
        const query = document.getElementById('compose-user-search').value.toLowerCase();
        if (!query) {
            document.getElementById('compose-user-results').innerHTML = '';
            return;
        }
        
        const matchedUsers = this.allUsers.filter(user => 
            user.name.toLowerCase().includes(query) || 
            user.email.toLowerCase().includes(query)
        );
        
        const resultsHtml = matchedUsers.map(user => `
            <div class="user-result" onclick="helpBoard.selectUserForCompose(${user.id})">
                <div class="user-avatar-small">
                    ${user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                    <div style="font-weight: 500;">${user.name}</div>
                    <div style="font-size: 0.85rem; color: #666;">${user.email} • ${user.location}</div>
                </div>
            </div>
        `).join('');
        
        document.getElementById('compose-user-results').innerHTML = resultsHtml;
    }
    
    selectUserForCompose(userId) {
        const user = this.allUsers.find(u => u.id === userId);
        if (!user) return;
        
        this.composeSelectedUser = user;
        
        // Show selected user
        const selectedUserDiv = document.getElementById('compose-selected-user');
        selectedUserDiv.innerHTML = `
            <div class="user-avatar-small">
                ${user.name.charAt(0).toUpperCase()}
            </div>
            <div class="selected-user-info">
                <div class="selected-user-name">${user.name}</div>
                <div class="selected-user-email">${user.email}</div>
            </div>
            <button class="remove-selected-user" onclick="helpBoard.removeSelectedUserFromCompose()">
                ×
            </button>
        `;
        selectedUserDiv.classList.add('active');
        
        // Clear search
        document.getElementById('compose-user-search').value = '';
        document.getElementById('compose-user-results').innerHTML = '';
    }
    
    removeSelectedUserFromCompose() {
        this.composeSelectedUser = null;
        document.getElementById('compose-selected-user').classList.remove('active');
        document.getElementById('compose-selected-user').innerHTML = '';
    }
    
    sendPrivateMessage(event) {
        event.preventDefault();
        
        if (!this.composeSelectedUser) {
            this.showMessage('Please select a user to send the message to.', 'error');
            return;
        }
        
        const subject = document.getElementById('compose-subject').value;
        const message = document.getElementById('compose-message').value;
        const type = document.getElementById('compose-item-type').value;
        const isUrgent = document.getElementById('compose-urgent').checked;
        
        const newMessage = {
            id: Date.now(),
            from: 'current_user',
            to: this.composeSelectedUser,
            subject: subject,
            type: type,
            message: message,
            timestamp: new Date(),
            isRead: false,
            isUrgent: isUrgent,
            thread: [
                {
                    id: 1,
                    sender: 'You',
                    message: message,
                    timestamp: new Date(),
                    isOwn: true
                }
            ]
        };
        
        this.sentMessages.unshift(newMessage);
        
        // Close modal and clear form
        this.closeModal('compose-modal');
        document.getElementById('compose-form').reset();
        this.removeSelectedUserFromCompose();
        
        this.showMessage('Private message sent successfully!', 'success');
        
        // If we're on the sent tab, refresh the list
        if (this.currentMessageTab === 'sent') {
            this.renderMessageList();
        }
    }
    
    updateMessageCounts() {
        const inboxCount = this.messages.length;
        const sentCount = this.sentMessages.length;
        const privateCount = this.privateRequests.length;
        
        document.getElementById('inbox-count').textContent = inboxCount;
        document.getElementById('sent-count').textContent = sentCount;
        document.getElementById('private-count').textContent = privateCount;
    }
    
    updateMessageNotification() {
        const notification = document.getElementById('message-notification');
        if (this.unreadMessageCount > 0) {
            notification.textContent = this.unreadMessageCount;
            notification.style.display = 'flex';
        } else {
            notification.style.display = 'none';
        }
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Global functions for HTML onclick handlers
function showSection(sectionId) {
    helpBoard.showSection(sectionId);
}

function submitPost(event) {
    helpBoard.submitPost(event);
}

function filterPosts() {
    helpBoard.filterPosts();
}

// Initialize the application
const helpBoard = new WeHelpApp();

// Show hero section by default
document.addEventListener('DOMContentLoaded', function() {
    // Ensure hero is visible on load
    document.getElementById('hero').style.display = 'block';
    
    // Initialize auth UI
    helpBoard.updateAuthUI();
});
