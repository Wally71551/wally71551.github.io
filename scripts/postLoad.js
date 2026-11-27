let postList;

Init();

async function Init()
{
    let params = new URLSearchParams(window.location.search);
    let slug = params.get('p');

    if(!slug)
    {
        slug = await GetFallbackSlug();
    }

    let response = await fetch(`content/posts/${slug}.md`);
    if(!response.ok)
    {
        slug = await GetFallbackSlug();
        response = await fetch(`content/posts/${slug}.md`);
    }

    let postText = await response.text();
    let parsed = ParsePostMD(postText);
        
    document.querySelector('.post-title').textContent = parsed.data.title;
    document.title = `${parsed.data.title} — Wally71551`;
    document.querySelector('.post-date').textContent = FormatDateToString(parsed.data.postDate);

    if(parsed.data.coverImageURL)
    {
        let coverElement = document.querySelector('.post-header-image');
        coverElement.src = GetPostHeaderPicture(parsed.data.coverImageURL);
    }

    document.querySelector('.post-body').innerHTML = ConvertToMarkdown(parsed.content);
}

//If there is no post with the given ID, grab the most recent
async function GetFallbackSlug()
{
    if(!postList)
    {
        postList = await LoadPostListData();
    }

    return postList[0].postID;
}

//Parse post MD
function ParsePostMD(fileText) {
    // Regex to match front matter block between two sets of ---
    let frontMatterRegex = /^---\s*([\s\S]*?)\s*---([\s\S]*)$/;
    const match = fileText.match(frontMatterRegex);

    if (!match) {
        return { data: {}, content: fileText };
    }

    const frontMatterBlock = match[1];
    const content = match[2].trim();
    const data = {};

    // Parse key-value pairs line by line
    frontMatterBlock.split('\n').forEach(line => {
        const colonIndex = line.indexOf(':');
        if (colonIndex !== -1)
        {
            let key = line.slice(0, colonIndex).trim();
            let value = line.slice(colonIndex + 1).trim();

            // Strip surrounding quotes if the value is wrapped in them
            if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'")))
            {
                value = value.slice(1, -1);
            }

            data[key] = value;
        }
    });

    return { data, content };
}