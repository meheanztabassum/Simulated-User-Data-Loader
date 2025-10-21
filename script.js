const btn = document.getElementById("loadBtn");
const status = document.getElementById("status");

btn.addEventListener("click", () => {
  status.textContent = "Fetching user...";

  getUser((user) => {
    status.textContent = `User: ${user.name}`;

    getPosts(user.id, (posts) => {
      status.textContent += ` | Post: ${posts[0].title} `;

      getComments(posts[0].id,(comments) => {
        status.textContent += ` | Comments: ${comments.length} `;
      });
    });
  });
});

function getUser(callback){
  setTimeout(() => callback({ id: 1, name: "Megha"}),1000);
}

function getPosts(userId,callback){
  setTimeout(() => callback([{ id : 101, title: "My First Post"}]),1000);
}

function getComments(postId, callback){
  setTimeout(() => callback(["Nice", "Awesome!"]),1000);
}