// Hamburger-menu--------------
// しくみ：JS は is-open というクラスを付けたり外したりするだけ。
// is-open が付いたときの見た目（メニュー表示・× になる）は header.css に書いてある。

// const = 定数 → 名前をきめて役割をつける
// class で取るときは querySelector（先頭に . を付ける）
const hamburger = document.querySelector('.hamburger');
// id で取るときは getElementById（# は付けない）
const menu = document.getElementById('global-menu');

// addEventListener = イベントを設定する（イベント→〇〇をしたら〇〇をする）
// ボタンをクリックしたら
hamburger.addEventListener('click', () => {
  // toggle = なければ付ける、あれば外す（押すたびに 開く ⇔ 閉じる）
  hamburger.classList.toggle('is-open');
  menu.classList.toggle('is-open');
});

// メニューの中のリンク（a タグ）を全部取ってくる
const links = document.querySelectorAll('#global-menu a');

// forEach → グループや、まとまりをまとめて一つずつ並べることができる
// リンクを1つずつ取り出して
links.forEach((link) => {
  // そのリンクをクリックしたら、メニューを閉じる
  link.addEventListener('click', () => {
    hamburger.classList.remove('is-open');
    menu.classList.remove('is-open');
  });
});
