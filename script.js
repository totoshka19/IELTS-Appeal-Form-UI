document.addEventListener('DOMContentLoaded', () => {
    const uploadSlots = document.querySelectorAll('.upload-slot');
    let uploadedFileCount = 0;

    function updateUploadItemUI(slotElement, isUploaded, slotNumber) {
        const uploadItem = slotElement.querySelector('.upload-item');
        const iconWrapper = uploadItem.querySelector('.upload-item__icon-wrapper');
        const icon = iconWrapper.querySelector('.upload-item__icon');
        const mainContent = uploadItem.querySelector('.upload-item__main-content');
        let checkmark = mainContent.querySelector('.upload-item__checkmark-icon');

        mainContent.querySelector('.upload-item__number').textContent = slotNumber;

        if (isUploaded) {
            uploadItem.classList.remove('upload-item--empty');
            uploadItem.classList.add('upload-item--uploaded');
            icon.src = 'svg/icon-pencil.svg';
            icon.alt = 'Редактировать';
            uploadItem.style.cursor = 'pointer';

            if (!checkmark) {
                checkmark = document.createElement('img');
                checkmark.src = 'svg/icon-checkmark.svg';
                checkmark.alt = 'Загружено';
                checkmark.classList.add('upload-item__checkmark-icon');
                mainContent.appendChild(checkmark);
            }
        } else {
            uploadItem.classList.remove('upload-item--uploaded');
            uploadItem.classList.add('upload-item--empty');
            icon.src = 'svg/icon-plus.svg';
            icon.alt = 'Добавить';
            uploadItem.style.cursor = 'pointer';

            if (checkmark) {
                checkmark.remove();
            }
        }
    }

    updateUploadItemUI(uploadSlots[0], false, 1);
    uploadSlots[1].classList.add('hidden');

    uploadSlots.forEach(slot => {
        const fileInput = slot.querySelector('.hidden-file-input');
        const uploadItem = slot.querySelector('.upload-item');
        const slotNumber = parseInt(slot.dataset.slotId);

        uploadItem.addEventListener('click', () => {
            fileInput.click();
        });

        fileInput.addEventListener('change', (event) => {
            if (event.target.files.length > 0) {

                if (uploadItem.classList.contains('upload-item--empty')) {
                    uploadedFileCount++;
                }

                updateUploadItemUI(slot, true, slotNumber);

                if (uploadedFileCount === 1 && uploadSlots.length > 1) {
                    uploadSlots[1].classList.remove('hidden');
                    updateUploadItemUI(uploadSlots[1], false, 2);
                }
            }
            event.target.value = '';
        });
    });
});