let posts;
let postGrid;

const postTemplate = document.getElementById("post-grid");

Init();

async function Init()
{
    posts = await LoadPostListData();
    PageLoad();
}

function PageLoad()
{
    postGrid = document.querySelector('.platform-content-grid');
    posts.sort((a, b) => b.postDate.localeCompare(a.postDate));
    posts.forEach(PostSetup);
}

function PostSetup(postData, index)
{
    let postElement = postTemplate.content.cloneNode(true);
    let image = postElement.querySelector('img');
    image.src = GetPostHeaderPicture(postData.coverImageURL);

    let title = postElement.querySelector('.project-title');
    title.textContent = postData.title;

    let date = postElement.querySelector('.project-subtitle');
    date.textContent = FormatDateToString(postData.postDate);

    let gridItemDiv = postElement.querySelector('.grid-item');
    gridItemDiv.addEventListener('click', (e) => {
        window.location.href = `post.html?p=${encodeURIComponent(postData.postID)}`;
    });

    postGrid.append(postElement);
}