import readline from "readline";
import fs from "fs";

const FILE = "blog.json";

// =====================
// FILE HANDLING
// =====================
function loadPosts() {
    try {
        if (!fs.existsSync(FILE)) return [];
        const data = fs.readFileSync(FILE, "utf-8");
        return JSON.parse(data || "[]");
    } catch (err) {
        console.log("Error loading posts:", err);
        return [];
    }
}

function savePosts(posts) {
    fs.writeFileSync(FILE, JSON.stringify(posts, null, 2));
}

// =====================
// SETUP
// =====================
let posts = loadPosts();

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

// =====================
// MENU
// =====================
function showMenu() {
    console.log(`
=== BLOG CLI ===
1. Create Post
2. View Posts
3. Edit Post
4. Delete Post
5. Exit
  `);

    rl.question("Choose (1-5): ", handleMenu);
}

// =====================
// MENU HANDLER
// =====================
function handleMenu(choice) {
    switch (choice) {
        case "1": return createPost();
        case "2": return viewPosts();
        case "3": return editPost();
        case "4": return deletePost();
        case "5":
            console.log("Goodbye 👋");
            rl.close();
            return;
        default:
            console.log("Invalid choice");
            return showMenu();
    }
}

// =====================
// CREATE
// =====================
function createPost() {
    rl.question("Title: ", (title) => {
        rl.question("Content: ", (content) => {
            const newPost = {
                id: Date.now(), // unique id
                title,
                content,
                createdAt: new Date().toLocaleString(),
            };

            posts.push(newPost);
            savePosts(posts);

            console.log("✅ Post created!");
            showMenu();
        });
    });
}

// =====================
// VIEW
// =====================
function viewPosts() {
    posts = loadPosts();

    if (posts.length === 0) {
        console.log("⚠️ No posts yet");
    } else {
        posts.forEach((p, i) => {
            console.log(`\n${i + 1}. ${p.title}`);
            console.log(`   ${p.content}`);
            console.log(`   📅 ${p.createdAt}`);
        });
    }

    showMenu();
}

// =====================
// EDIT
// =====================
function editPost() {
    if (posts.length === 0) {
        console.log("No posts to edit");
        return showMenu();
    }

    rl.question("Enter post number: ", (num) => {
        const index = parseInt(num) - 1;

        if (isNaN(index) || index < 0 || index >= posts.length) {
            console.log("Invalid number");
            return showMenu();
        }

        const post = posts[index];

        rl.question(`New title (${post.title}): `, (newTitle) => {
            rl.question(`New content: `, (newContent) => {
                posts[index] = {
                    ...post,
                    title: newTitle || post.title,
                    content: newContent || post.content,
                };

                savePosts(posts);
                console.log("✏️ Updated!");
                showMenu();
            });
        });
    });
}

// =====================
// DELETE
// =====================
function deletePost() {
    if (posts.length === 0) {
        console.log("No posts to delete");
        return showMenu();
    }

    rl.question("Enter post number: ", (num) => {
        const index = parseInt(num) - 1;

        if (isNaN(index) || index < 0 || index >= posts.length) {
            console.log("Invalid number");
            return showMenu();
        }

        posts.splice(index, 1);
        savePosts(posts);

        console.log("🗑️ Deleted!");
        showMenu();
    });
}

// START APP
showMenu();