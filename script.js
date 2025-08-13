const accessKey = '9WA976UBGVdb_NM9886X89BijfoqH1x513iNlVFIog8';

const searchInput = document.querySelector('.image-search');
const imageContainer = document.querySelector('.image-container');
const searchForm = document.querySelector('form');
const  loadMoreBtn= document.querySelector('.loadMoreBtn');
let page = 1; 

const fetchImages = async (query,pageNo) => {
    
    
    try {
        if(pageNo === 1){
        imageContainer.innerHTML = ''
    }
    
    //console.log(query);

    // ✅ Correct endpoint for searching images
    const url = `https://api.unsplash.com/search/photos?query=${query}&per_page=28&page=${pageNo}&client_id=${accessKey}`;
        const response = await fetch(url);
        const data = await response.json();

        console.log(data);

        //imageContainer.innerHTML = ''; // Clear old results

        if (!data.results || data.results.length === 0) {
            imageContainer.innerHTML = `<h2>No results found!</h2>`;
            return;
        }
        if(data.results.length > 0){
            data.results.forEach(photo => {
            const imageElement = document.createElement('div');
            imageElement.classList.add('imageDiv')
            imageElement.innerHTML = `<img src="${photo.urls.regular}" alt="${photo.alt_description || 'Unsplash Image'}"/>`;

            // create overlay div
            const overlayElement  = document.createElement('div')
            overlayElement.classList.add('overlay')

            const overlayText = document.createElement('h3')
            overlayText.innerHTML = `${photo.alt_description}`

            overlayElement.appendChild(overlayText)

            imageElement.appendChild(overlayElement)

            imageContainer.appendChild(imageElement);

            if(data.total_pages === pageNo){
                loadMoreBtn.style.display = "none"
            }
            else{
                loadMoreBtn.style.display = "block"
            }
        });
        }
        else{
            imageContainer.innerHTML = `<h2>Something went wrong. Please try again.</h2>`;
        }
       
    } catch (error) {
        console.error("Error fetching images:", error);
        imageContainer.innerHTML = `<h2>Something went wrong. Please try again.</h2>`;
        if(loadMoreBtn.style.display == "block"){
            loadMoreBtn.style.display = "none";
        }
    }
};



searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const inputText = searchInput.value.trim();
    if (inputText !== '') {
        page = 1;
        fetchImages(inputText,page);
    } else {
        imageContainer.innerHTML = `<h2>Please enter a search query!!</h2>`;
    }
});

loadMoreBtn.addEventListener('click',()=>{
    fetchImages(searchInput.value.trim(),++page);
})