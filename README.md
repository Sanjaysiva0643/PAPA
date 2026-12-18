# Sembaruthi — 21st Birthday Surprise Website

A responsive romantic birthday website built with plain HTML, CSS and JavaScript.

## 1. Open in VS Code
1. Download and extract `Sembaruthi_21st_Birthday.zip`.
2. Open VS Code.
3. Select **File → Open Folder**.
4. Choose the extracted `Sembaruthi_21st_Birthday` folder.
5. Open `index.html` and use **Live Server** (install the "Live Server" extension if needed), then click **Go Live**.

You can also double-click `index.html` to preview it, but Live Server is recommended.

## 2. Set your secret password
Open `script.js` and find:

```js
const SECRET_PASSWORD = "Semba21";
```

Replace `Semba21` with your own secret password. Share the password with Sembaruthi separately.

**Important privacy note:** this is a front-end password gate, not real security. The password is stored in JavaScript and can be discovered by someone who knows how to inspect website files. Do not put private or sensitive photos/messages here if you need strong access control. A truly private site needs server-side authentication.

## 3. Add your photos
Copy three photos into the `assets` folder and name them exactly:
- `memory-1.jpg`
- `memory-2.jpg`
- `memory-3.jpg`

If your photos are PNG, either convert them to JPG or update the image filenames in `index.html` to `.png`.

Use photos that both of you are comfortable sharing. Avoid uploading intimate or sensitive images to a public hosting service.

## 4. Add background music
Add an MP3 that you own or have permission to use into `assets` and name it:
- `our-song.mp3`

The browser will only start music after the visitor presses **Play music**. This is normal browser behaviour.

## 5. Personalise your story and messages
- Edit the story paragraphs in `index.html`.
- Edit the 21 reasons and 3 secret gift messages near the top of `script.js`.
- Change the signature or any wording you want in `index.html`.
- Change colours in the `:root` section at the top of `style.css`.

## 6. Test before sharing
- Check the password works and the wrong password shows an error.
- Test the page on a phone-sized browser window.
- Test the music after adding your MP3.
- Check all three photos load.
- Keep a backup copy of your project.

## 7. Publish
You can host the site on a static hosting service such as GitHub Pages or Netlify. Remember: a JavaScript-only password gate does not protect files from being accessed directly on a public host. For genuine privacy, use a host/platform with server-side password protection or authentication.
