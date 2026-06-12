// DOM Element Elements
const liveClock = document.getElementById('live-clock');
const todayLongDate = document.getElementById('today-long-date');
const calendarMonthYear = document.getElementById('calendar-month-year');
const calendarDaysGrid = document.getElementById('calendar-days-grid');
const prevMonthBtn = document.getElementById('prev-month-btn');
const nextMonthBtn = document.getElementById('next-month-btn');
const gotoTodayBtn = document.getElementById('goto-today-btn');
const eventsContainer = document.getElementById('events-container');

// Months Array
const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

// Sample Dummy Events to make the UI look very realistic and beautiful
const sampleEvents = {
    1: [{ time: "09:00 AM", title: "Project Kickoff Meeting", type: "work" }],
    5: [{ time: "02:30 PM", title: "UI/UX Review Session", type: "design" }],
    12: [{ time: "11:00 AM", title: "GitHub Code Push & Deploy", type: "dev" }, { time: "04:00 PM", title: "Team Coffee Break", type: "social" }],
    18: [{ time: "01:00 PM", title: "Marketing Strategy", type: "work" }],
    25: [{ time: "06:00 PM", title: "Gym & Fitness Session", type: "personal" }]
};

// Set State
let dateObject = new Date();
let activeMonth = dateObject.getMonth();
let activeYear = dateObject.getFullYear();

// 1. LIVE DIGITAL CLOCK & REALTIME DATE
function updateTimeAndSidebarDate() {
    const now = new Date();
    
    // Formatting Live Clock
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;
    liveClock.innerText = `${hours}:${minutes}:${seconds}`;

    // Formatting Sidebar Long Date
    const options = { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' };
    todayLongDate.innerText = now.toLocaleDateString('en-US', options);
}
setInterval(updateTimeAndSidebarDate, 1000);
updateTimeAndSidebarDate(); // Initial Call

// 2. LOAD EVENTS TO SIDEBAR
function loadEvents(day) {
    eventsContainer.innerHTML = "";
    const dayEvents = sampleEvents[day] || [];

    if (dayEvents.length === 0) {
        eventsContainer.innerHTML = `
            <div class="text-center p-6 bg-white/[0.02] border border-dashed border-white/10 rounded-2xl text-slate-500 text-xs">
                <i class="fa-solid fa-face-smile text-lg mb-2 block text-slate-600"></i>
                No events scheduled for this day.
            </div>`;
        return;
    }

    dayEvents.forEach(ev => {
        let colorClasses = "border-indigo-500 bg-indigo-500/10 text-indigo-300";
        if(ev.type === 'dev') colorClasses = "border-emerald-500 bg-emerald-500/10 text-emerald-300";
        if(ev.type === 'design') colorClasses = "border-fuchsia-500 bg-fuchsia-500/10 text-fuchsia-300";
        if(ev.type === 'personal') colorClasses = "border-amber-500 bg-amber-500/10 text-amber-300";

        eventsContainer.innerHTML += `
            <div class="p-3 border-l-4 rounded-r-xl ${colorClasses} flex justify-between items-center transition-all hover:scale-[1.02]">
                <div>
                    <h4 class="font-bold text-xs text-white">${ev.title}</h4>
                    <span class="text-[10px] opacity-70">${ev.time}</span>
                </div>
                <i class="fa-solid fa-xs fa-arrow-right-long opacity-40"></i>
            </div>`;
    });
}

// 3. RENDER THE PRESTIGE CALENDAR GRID
function buildCalendarGrid() {
    const firstDayOfWeek = new Date(activeYear, activeMonth, 1).getDay();
    const daysInCurrentMonth = new Date(activeYear, activeMonth + 1, 0).getDate();
    const daysInPreviousMonth = new Date(activeYear, activeMonth, 0).getDate();

    calendarMonthYear.innerText = `${months[activeMonth]} ${activeYear}`;
    let injectedHTML = "";

    // A. Generate Days from Previous Month (Faded placeholders)
    for (let x = firstDayOfWeek; x > 0; x--) {
        injectedHTML += `
            <div class="text-slate-600/40 p-3 flex items-center justify-center cursor-not-allowed select-none text-xs">
                ${daysInPreviousMonth - x + 1}
            </div>`;
    }

    // B. Generate Days of the Current Month
    for (let day = 1; day <= daysInCurrentMonth; day++) {
        const isSystemToday = day === new Date().getDate() && 
                              activeMonth === new Date().getMonth() && 
                              activeYear === new Date().getFullYear();

        const hasEvent = sampleEvents[day] ? true : false;

        if (isSystemToday) {
            // High-end Glowing layout for current day
            injectedHTML += `
                <div onclick="loadEvents(${day})" class="day-cell p-3 flex flex-col items-center justify-between bg-gradient-to-tr from-violet-500 to-indigo-600 text-white rounded-2xl shadow-xl shadow-indigo-500/30 font-bold transform scale-105 cursor-pointer relative border border-white/20">
                    <span>${day}</span>
                    ${hasEvent ? '<span class="w-1.5 h-1.5 bg-white rounded-full mt-1"></span>' : '<span class="w-1.5 h-1.5 opacity-0 mt-1"></span>'}
                </div>`;
        } else {
            // Premium layout for regular days
            injectedHTML += `
                <div onclick="loadEvents(${day})" class="day-cell p-3 flex flex-col items-center justify-between text-slate-300 hover:text-white bg-white/[0.01] hover:bg-white/[0.08] rounded-2xl border border-white/[0.03] hover:border-white/20 cursor-pointer relative">
                    <span>${day}</span>
                    ${hasEvent ? '<span class="w-1.5 h-1.5 bg-fuchsia-500 rounded-full mt-1 shadow-sm shadow-fuchsia-500"></span>' : '<span class="w-1.5 h-1.5 opacity-0 mt-1"></span>'}
                </div>`;
        }
    }

    calendarDaysGrid.innerHTML = injectedHTML;
}

// 4. CONTROLLERS / EVENT LISTENERS
prevMonthBtn.addEventListener('click', () => {
    activeMonth--;
    if (activeMonth < 0) {
        activeMonth = 11;
        activeYear--;
    }
    buildCalendarGrid();
});

nextMonthBtn.addEventListener('click', () => {
    activeMonth++;
    if (activeMonth > 11) {
        activeMonth = 0;
        activeYear++;
    }
    buildCalendarGrid();
});

gotoTodayBtn.addEventListener('click', () => {
    const today = new Date();
    activeMonth = today.getMonth();
    activeYear = today.getFullYear();
    buildCalendarGrid();
    loadEvents(today.getDate());
});

// INITIALIZE SYSTEM
buildCalendarGrid();
loadEvents(new Date().getDate()); // Load today's event by default