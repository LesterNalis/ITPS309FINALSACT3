const photoInput = document.querySelector('#photoInput');
const dialog = document.querySelector('#profileDialog');
const toast = document.querySelector('#toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

document.querySelector('#uploadTrigger').addEventListener('click', () => photoInput.click());
photoInput.addEventListener('change', () => {
  if (photoInput.files?.length) document.querySelector('#photoForm').requestSubmit();
});

const serverMessage = toast.textContent.trim();
if (serverMessage) showToast(serverMessage);

document.querySelectorAll('.tab').forEach(tab => tab.addEventListener('click', event => {
  event.preventDefault();
  document.querySelectorAll('.tab').forEach(item => item.classList.remove('active'));
  tab.classList.add('active');
  showToast(`${tab.textContent.trim().split(' ')[0]} section selected`);
}));

const nameInput = document.querySelector('#nameInput');
const bioInput = document.querySelector('#bioInput');
document.querySelector('#editButton').addEventListener('click', () => dialog.showModal());
document.querySelector('#editDetails').addEventListener('click', () => dialog.showModal());
document.querySelector('#saveProfile').addEventListener('click', () => {
  const name = nameInput.value.trim().slice(0, 40);
  const bio = bioInput.value.trim().slice(0, 100);
  if (name) document.querySelector('h1').textContent = name;
  if (bio) document.querySelector('.bio').textContent = bio;
  document.querySelector('#composerTrigger').textContent = `Write a post…`;
  dialog.close();
  showToast('Your profile has been updated.');
});

document.querySelector('#likeButton').addEventListener('click', event => {
  const button = event.currentTarget;
  const liked = button.classList.toggle('liked');
  button.innerHTML = `<span class="action-like">${liked ? '♥' : '♡'}</span> ${liked ? 'Liked' : 'Like'}`;
  document.querySelector('#reactionCount').textContent = String(Number(document.querySelector('#reactionCount').textContent) + (liked ? 1 : -1));
});

document.querySelector('#commentButton').addEventListener('click', () => {
  const box = document.querySelector('#commentBox');
  box.hidden = !box.hidden;
  if (!box.hidden) document.querySelector('#commentInput').focus();
});
document.querySelector('#sendComment').addEventListener('click', () => {
  const input = document.querySelector('#commentInput');
  if (!input.value.trim()) return showToast('Write a comment first.');
  const comments = document.querySelector('#commentCount');
  comments.textContent = String(Number(comments.textContent) + 1);
  input.value = '';
  document.querySelector('#commentBox').hidden = true;
  showToast('Your comment has been added.');
});

document.querySelector('#composerTrigger').addEventListener('click', () => showToast('You’re all set to create a post.'));
document.querySelectorAll('[data-toast]').forEach(button => button.addEventListener('click', () => showToast(button.dataset.toast)));
document.querySelector('#moreButton').addEventListener('click', () => showToast('More profile options'));
document.querySelector('#search').addEventListener('keydown', event => {
  if (event.key === 'Enter' && event.currentTarget.value.trim()) showToast(`Searching for “${event.currentTarget.value.trim()}”`);
});
