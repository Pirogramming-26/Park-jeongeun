// 서버에 POST 요청을 보내고, 결과(JSON)를 돌려받는 함수
async function sendPost(url, data) {
  const csrfToken = document.querySelector('meta[name="csrf-token"]').content;
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'X-CSRFToken': csrfToken },
    body: new URLSearchParams(data),
  });

  if (response.redirected) {
    location.href = '/users/login/?next=' + encodeURIComponent(location.pathname);
    return null;
  }
  return response.json();
}

document.querySelectorAll('.star-btn').forEach((button) => {
  button.addEventListener('click', async () => {
    const result = await sendPost(button.dataset.url, {});
    if (!result) return;
    button.textContent = result.starred ? '★' : '☆';
    button.parentElement.querySelector('.star-count').textContent = result.star_count;
  });
});

document.querySelectorAll('.interest-btn').forEach((button) => {
  button.addEventListener('click', async () => {
    const result = await sendPost(button.dataset.url, { action: button.dataset.action });
    if (!result) return;
    button.parentElement.querySelector('.interest-count').textContent = result.interest;
  });
});
