document.addEventListener('DOMContentLoaded', () => {
    const currentMonthYear = document.getElementById('current-month-year');
    const calendarGrid = document.getElementById('calendar-grid');
    const prevMonthButton = document.getElementById('prev-month');
    const nextMonthButton = document.getElementById('next-month');

    const memoContainer = document.getElementById('memo-container');
    const selectedDateEl = document.getElementById('selected-date');
    const memoTextarea = document.getElementById('memo-textarea');
    const saveMemoButton = document.getElementById('save-memo');
    const deleteMemoButton = document.getElementById('delete-memo');
    const closeMemoButton = document.getElementById('close-memo');

    let currentDate = new Date();
    let selectedDateKey = '';

    const getMemo = (dateKey) => {
        return localStorage.getItem(dateKey);
    };

    const saveMemo = (dateKey, memo) => {
        localStorage.setItem(dateKey, memo);
    };

    const deleteMemo = (dateKey) => {
        localStorage.removeItem(dateKey);
    };

    const renderCalendar = () => {
        calendarGrid.innerHTML = `
            <div class="day-name">일</div> <div class="day-name">월</div> <div class="day-name">화</div>
            <div class="day-name">수</div> <div class="day-name">목</div> <div class="day-name">금</div> <div class="day-name">토</div>
        `;

        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        currentMonthYear.textContent = `${year}년 ${month + 1}월`;

        const firstDayOfMonth = new Date(year, month, 1).getDay();
        const lastDateOfMonth = new Date(year, month + 1, 0).getDate();

        for (let i = 0; i < firstDayOfMonth; i++) {
            calendarGrid.appendChild(document.createElement('div'));
        }

        for (let i = 1; i <= lastDateOfMonth; i++) {
            const dateCell = document.createElement('div');
            dateCell.className = 'date-cell';
            dateCell.textContent = i;
            
            const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
            dateCell.dataset.dateKey = dateKey;

            const today = new Date();
            if (year === today.getFullYear() && month === today.getMonth() && i === today.getDate()) {
                dateCell.classList.add('today');
            }
            
            if (getMemo(dateKey)) {
                dateCell.classList.add('has-memo');
            }

            dateCell.addEventListener('click', () => {
                selectedDateKey = dateKey;
                selectedDateEl.textContent = `${year}년 ${month + 1}월 ${i}일`;
                memoTextarea.value = getMemo(dateKey) || '';
                memoContainer.style.display = 'block';
            });

            calendarGrid.appendChild(dateCell);
        }
    };

    prevMonthButton.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar();
    });

    nextMonthButton.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar();
    });

    saveMemoButton.addEventListener('click', () => {
        if (selectedDateKey) {
            saveMemo(selectedDateKey, memoTextarea.value);
            alert('메모가 저장되었습니다.');
            document.querySelector(`[data-date-key="${selectedDateKey}"]`).classList.add('has-memo');
        }
    });

    deleteMemoButton.addEventListener('click', () => {
        if (selectedDateKey && confirm('정말로 이 날짜의 메모를 삭제하시겠습니까?')) {
            deleteMemo(selectedDateKey);
            memoTextarea.value = '';
            alert('메모가 삭제되었습니다.');
            document.querySelector(`[data-date-key="${selectedDateKey}"]`).classList.remove('has-memo');
            memoContainer.style.display = 'none';
        }
    });

    closeMemoButton.addEventListener('click', () => {
        memoContainer.style.display = 'none';
    });

    renderCalendar();
});