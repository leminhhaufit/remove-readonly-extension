// Hàm xử lý xóa bỏ dialog quảng cáo và lớp nền mờ khi click vào input
const removeUpgradeModal = () => {
  setTimeout(() => {
    // Xóa lớp nền đen mờ
    const backdrop = document.querySelector('.fade.modal-backdrop.show');
    if (backdrop) backdrop.remove();

    // Xóa cửa sổ thông báo Upgrade
    const modal = document.querySelector('div[role="dialog"].fade.modal.show');
    if (modal) modal.remove();

    // Khôi phục thanh cuộn cho trang web
    document.body.classList.remove('modal-open');
    document.body.style.overflow = '';
  }, 10);
};

// Hàm quét và gỡ bỏ readonly trên tất cả các input text
const unlockAllInputs = () => {
  const inputElements = document.querySelectorAll('input[type="text"][readonly]');
  
  inputElements.forEach((input) => {
    // Gỡ bỏ thuộc tính readonly
    input.removeAttribute('readonly');

    // Gán sự kiện chặn dialog quảng cáo khi người dùng click/focus
    input.addEventListener('click', removeUpgradeModal);
    input.addEventListener('focus', removeUpgradeModal);
  });
};

// 1. Chạy ngay khi trang vừa tải xong
unlockAllInputs();

// 2. Chạy liên tục để quét các ô input mới sinh ra sau khi trang web tải xong bằng Ajax/React
const observer = new MutationObserver(() => {
  unlockAllInputs();
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});
