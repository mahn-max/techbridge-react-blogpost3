

export const postsData = [
  
];


function nextPostID()
{
  const IDs = postsData.map((post) => post.id);
  const maxPostID = Math.max(...IDs);
  for (let i = maxPostID; i > 0; i--)
  {
    const strID = i.toString();
    if (!IDs.includes(strID))
      return strID;
  }
  return (maxPostID + 1).toString();
}


export function writePost(data)
{
  const post = (data !== undefined && data instanceof Object)
    ? data : {
      title   : "",
      content : "",
      author  : "",
      date    : "",
    };
  /* check if the post id already exists */
  const index = getPostIndex(post.id);
  if (Object.hasOwn(post, "id") && index !== undefined)
    postsData[index] = post;
  else
  {
    post.id = nextPostID();
    postsData.push(post);
  }
  return post.id;
}


export function getPostIndex(id)
{
  if (!id) return undefined;
  return postsData.findIndex( (element, _index, _array) => element.id === id);
}

export function getPost(id)
{
  if (!id) return undefined;
  return postsData.find( (element, _index, _array) => element.id === id);
}

export function deletePost(id)
{
  return;
}


export default {
  writePost     : writePost,
  getPostIndex  : getPostIndex,
  getPost       : getPost,
  deletePost    : deletePost,
  postsData     : postsData
};
