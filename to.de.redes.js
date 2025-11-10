
        function showPage(pageName) {
  
            const pages = document.querySelectorAll('.page');
            pages.forEach(page => {
                page.classList.remove('active');
            });


            const targetPage = document.getElementById('page-' + pageName);
            if (targetPage) {
                targetPage.classList.add('active');

                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        }
    