// 指定した名前の画面だけを表示し、ほかの画面を隠す
function showScreen(name) {
  document.querySelectorAll('.screen').forEach((section) => {
    section.hidden = section.id !== 'screen-' + name;
  });

  // 下部メニューの「いまの画面」の印を付け替える
  document.querySelectorAll('.tabbar button').forEach((button) => {
    if (button.dataset.screen === name) {
      button.setAttribute('aria-current', 'page');
    } else {
      button.removeAttribute('aria-current');
    }
  });
}

// 下部メニューのボタンを押したら、その画面に切り替える
document.querySelectorAll('.tabbar button').forEach((button) => {
  button.addEventListener('click', () => showScreen(button.dataset.screen));
});

// 起動時はお客様一覧を表示する
showScreen('customers');