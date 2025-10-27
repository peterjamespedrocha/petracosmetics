
(function() {
  
    // Footer
    const yearEl = document.getElementById('year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  
    seedUGCGrid();
  
    // Contact form
    setupContactForm();
  
    function seedUGCGrid() {
      const ugcGrid = document.getElementById('ugc-grid');
      const tpl = document.getElementById('ugc-template');
      if (!ugcGrid || !tpl) return;
      
      // Instgaram image
      const ugcData = [
        { 
          img: 'imgInsta/@petracosmetics.jpg',
          postUrl: 'https://www.instagram.com/p/C01QT1FR4aH/'
        },
        { 
          img: 'imgInsta/img.jpg', 
          postUrl: 'https://www.instagram.com/p/DDPpCFyy0QH/'
        },
        { 
          img: 'imgInsta/img2.jpg', 
          postUrl: 'https://www.instagram.com/p/C0viJvArwuY/'
        },
        { 
          img: 'imgInsta/img3.jpg', 
          postUrl: 'https://www.instagram.com/p/CxD6KX5BG4A/'
        },
        { 
          img: 'imgInsta/img4.jpg', 
          postUrl: 'https://www.instagram.com/p/C6yKhdrOEv9/'
        },
        { 
          img: 'imgInsta/img5.jpg', 
          postUrl: 'https://www.instagram.com/p/C263Z4gNRLq/'
        }
      ];
  
      ugcData.forEach(item => {
        const node = tpl.content.cloneNode(true);
        const link = node.querySelector('a.ugc-link');
        const imgContainer = node.querySelector('.placeholder-img-container');
  
        const img = document.createElement('img');
        img.src = item.img; 
        img.alt = "Petra Cosmetics Instagram Post";
        img.className = 'img-fluid';
        img.style.aspectRatio = '1/1';
        img.style.objectFit = 'cover';
        imgContainer.appendChild(img);
        

        link.href = item.postUrl;
        
        ugcGrid.appendChild(node);
      });
  
    }
  
    // Sets up the contact form submission.
    function setupContactForm() {
      const form = document.getElementById('contact-form');
      const toastEl = document.getElementById('contactToast');
      if (!form || !toastEl) return;
    }
  
  })();