(() => {
  const DAY_START = 1 * 60; // 01:00
  const DAY_END = 24 * 60; // 24:00
  const PX_PER_MIN = 0.85;
  const MIN_GAP = 15;
  const STORAGE_KEY = "beeso_schedule_v2";
  const DAYS = [2, 3, 4, 5, 6, 7, 0]; // Thứ 2 → Chủ nhật
  const COLORS = ["sun", "lavender", "honey", "bloom", "petal", "mint", "sky", "custom"];

  const PERIODS = {
    1: [7 * 60, 7 * 60 + 50],
    2: [7 * 60 + 50, 8 * 60 + 40],
    3: [8 * 60 + 50, 9 * 60 + 40],
    4: [9 * 60 + 45, 10 * 60 + 35],
    5: [10 * 60 + 35, 11 * 60 + 25],
    6: [11 * 60 + 30, 12 * 60 + 20],
    7: [13 * 60, 13 * 60 + 50],
    8: [13 * 60 + 50, 14 * 60 + 40],
    9: [14 * 60 + 50, 15 * 60 + 40],
    10: [15 * 60 + 45, 16 * 60 + 35],
    11: [16 * 60 + 35, 17 * 60 + 25],
    12: [17 * 60 + 30, 18 * 60 + 20],
    13: [18 * 60 + 20, 19 * 60 + 10],
    14: [19 * 60 + 20, 20 * 60 + 10],
    15: [20 * 60 + 10, 21 * 60],
  };

  const DAY_NAMES = {
    2: "Thứ 2",
    3: "Thứ 3",
    4: "Thứ 4",
    5: "Thứ 5",
    6: "Thứ 6",
    7: "Thứ 7",
    0: "Chủ nhật",
  };

  const DAY_SHORT = {
    2: "Mon",
    3: "Tue",
    4: "Wed",
    5: "Thu",
    6: "Fri",
    7: "Sat",
    0: "Sun",
  };

  function fromPeriods(pStart, pEnd) {
    return { start: PERIODS[pStart][0], end: PERIODS[pEnd][1] };
  }

  const DEFAULT_EVENTS = [
    {
      id: "csvhvn",
      kind: "course",
      code: "3140020",
      name: "Cơ sở văn hóa Việt Nam",
      short: "CSVHVN",
      credits: 2,
      day: 2,
      ...fromPeriods(1, 2),
      room: "C501(LNH)",
      teacher: "Đàm Nghĩa Hiếu",
      note: "",
      color: "sun",
    },
    {
      id: "viet3",
      kind: "course",
      code: "4214760",
      name: "Viết 3",
      short: "Viết 3",
      credits: 3,
      day: 2,
      ...fromPeriods(4, 6),
      room: "B302 / Online",
      teacher: "Bùi Thị Hồng Trâm",
      note: "24/08–27/09: B302 · 28/09–01/11: Online · 02/11–06/12: B302",
      color: "lavender",
    },
    {
      id: "trung",
      kind: "course",
      code: "4150672",
      name: "Ngoại ngữ II.2 (Tiếng Trung)",
      short: "Tiếng Trung",
      credits: 3,
      day: 2,
      ...fromPeriods(12, 14),
      room: "B503(LNH)",
      teacher: "Phạm Lý Nhã Ca",
      note: "",
      color: "honey",
    },
    {
      id: "noi3",
      kind: "course",
      code: "4210603",
      name: "Nói 3",
      short: "Nói 3",
      credits: 3,
      day: 3,
      ...fromPeriods(7, 9),
      room: "B501(LNH)",
      teacher: "Hoàng Thị Tố Uyên",
      note: "",
      color: "bloom",
    },
    {
      id: "qhcc",
      kind: "course",
      code: "4215640",
      name: "Quan hệ công chúng",
      short: "QHCC",
      credits: 2,
      day: 4,
      ...fromPeriods(10, 11),
      room: "C502(LNH)",
      teacher: "Võ Hoàng Oanh",
      note: "",
      color: "petal",
    },
    {
      id: "gdtc",
      kind: "course",
      code: "0130130",
      name: "Giáo dục thể chất 3 (Bóng chuyền)",
      short: "GDTC 3",
      credits: 1,
      day: 5,
      ...fromPeriods(1, 4),
      room: "GDTC-131LN",
      teacher: "Đàm Hùng Phi",
      note: "",
      color: "mint",
    },
    {
      id: "tinhoc",
      kind: "course",
      code: "4215710",
      name: "Kỹ năng tin học văn phòng cơ bản",
      short: "Tin học VP",
      credits: 2,
      day: 5,
      ...fromPeriods(7, 8),
      room: "A302(LNH)",
      teacher: "Nguyễn Hà Phương",
      note: "",
      color: "sky",
    },
    {
      id: "nghe3",
      kind: "course",
      code: "4210593",
      name: "Nghe 3",
      short: "Nghe 3",
      credits: 2,
      day: 5,
      ...fromPeriods(9, 10),
      room: "A401(LNH)",
      teacher: "Đỗ Thị Quỳnh Hoa",
      note: "",
      color: "lavender",
    },
    {
      id: "doc3",
      kind: "course",
      code: "4214770",
      name: "Đọc 3",
      short: "Đọc 3",
      credits: 2,
      day: 6,
      ...fromPeriods(3, 4),
      room: "B503 / Online",
      teacher: "Khương Diệu My / Đỗ Thị Yến Nhi",
      note: "24/08–01/11: B503 · 02/11–06/12: Online",
      color: "honey",
    },
    {
      id: "ktct",
      kind: "course",
      code: "2120070",
      name: "Kinh tế chính trị Mác – Lênin",
      short: "KTCT ML",
      credits: 2,
      day: 6,
      ...fromPeriods(7, 8),
      room: "CS01(LNH)",
      teacher: "Vương Phương Hoa",
      note: "",
      color: "sun",
    },
  ];

  let events = loadEvents();
  let editingId = null;

  function loadEvents() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefaults();
      const list = JSON.parse(raw);
      if (!Array.isArray(list) || !list.length) return cloneDefaults();
      return list.map(normalizeEvent);
    } catch {
      return cloneDefaults();
    }
  }

  function cloneDefaults() {
    return DEFAULT_EVENTS.map((e) => ({ ...e }));
  }

  function normalizeEvent(e) {
    const start = Number(e.start);
    const end = Number(e.end);
    return {
      id: e.id || `e_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      kind: e.kind === "activity" ? "activity" : "course",
      code: e.code || "",
      name: e.name || "Không tên",
      short: e.short || (e.name || "Môn").slice(0, 18),
      credits: Number(e.credits) || 0,
      day: Number(e.day),
      start: Number.isFinite(start) ? start : DAY_START,
      end: Number.isFinite(end) ? end : DAY_START + 60,
      room: e.room || e.place || "",
      teacher: e.teacher || "",
      note: e.note || "",
      color: COLORS.includes(e.color) ? e.color : "custom",
    };
  }

  function saveEvents() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  }

  function minsToLabel(mins) {
    if (mins >= 24 * 60) return "24:00";
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  }

  function labelToMins(label) {
    if (label === "24:00") return 24 * 60;
    const [h, m] = String(label).split(":").map(Number);
    if (Number.isNaN(h) || Number.isNaN(m)) return null;
    return h * 60 + m;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function mergeIntervals(intervals) {
    if (!intervals.length) return [];
    const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
    const out = [sorted[0].slice()];
    for (let i = 1; i < sorted.length; i++) {
      const last = out[out.length - 1];
      const cur = sorted[i];
      if (cur[0] <= last[1]) last[1] = Math.max(last[1], cur[1]);
      else out.push(cur.slice());
    }
    return out;
  }

  function freeSlotsForDay(day) {
    const busy = events
      .filter((e) => e.day === day)
      .map((e) => [e.start, e.end]);
    const merged = mergeIntervals(busy);
    const gaps = [];
    let cursor = DAY_START;
    for (const [s, e] of merged) {
      if (s - cursor >= MIN_GAP) gaps.push({ day, start: cursor, end: s });
      cursor = Math.max(cursor, e);
    }
    if (DAY_END - cursor >= MIN_GAP) gaps.push({ day, start: cursor, end: DAY_END });
    return gaps;
  }

  function dayOptionsHtml(selected) {
    return DAYS.map(
      (d) =>
        `<option value="${d}" ${Number(selected) === d ? "selected" : ""}>${DAY_NAMES[d]}</option>`
    ).join("");
  }

  function buildHeader() {
    const header = document.getElementById("calHeader");
    if (!header) return;
    header.innerHTML = `
      <div class="cal-corner" aria-hidden="true"></div>
      ${DAYS.map(
        (d) => `<div class="cal-day-head">${DAY_NAMES[d]} <small>${DAY_SHORT[d]}</small></div>`
      ).join("")}
    `;
  }

  function buildGrid() {
    const hoursCol = document.getElementById("calHours");
    const body = document.getElementById("calBody");
    if (!hoursCol || !body) return;

    const height = (DAY_END - DAY_START) * PX_PER_MIN;
    hoursCol.style.height = `${height}px`;
    body.style.height = `${height}px`;

    hoursCol.innerHTML = "";
    for (let h = 1; h <= 23; h++) {
      const label = document.createElement("div");
      label.className = "cal-hour-label";
      label.style.top = `${(h * 60 - DAY_START) * PX_PER_MIN}px`;
      label.textContent = `${String(h).padStart(2, "0")}:00`;
      hoursCol.appendChild(label);
    }
    const endLabel = document.createElement("div");
    endLabel.className = "cal-hour-label";
    endLabel.style.top = `${(DAY_END - DAY_START) * PX_PER_MIN}px`;
    endLabel.textContent = "24:00";
    hoursCol.appendChild(endLabel);

    body.innerHTML = "";
    DAYS.forEach((day) => {
      const col = document.createElement("div");
      col.className = "cal-day-col";
      col.dataset.day = String(day);

      for (let h = 1; h <= 24; h++) {
        const line = document.createElement("div");
        line.className = "cal-hour-line";
        line.style.top = `${(h * 60 - DAY_START) * PX_PER_MIN}px`;
        col.appendChild(line);
      }

      freeSlotsForDay(day).forEach((gap) => {
        const top = (gap.start - DAY_START) * PX_PER_MIN;
        const heightPx = Math.max((gap.end - gap.start) * PX_PER_MIN - 2, 14);
        const free = document.createElement("button");
        free.type = "button";
        free.className = "cal-free";
        free.style.top = `${top}px`;
        free.style.height = `${heightPx}px`;
        free.title = `Trống ${minsToLabel(gap.start)}–${minsToLabel(gap.end)}`;
        free.addEventListener("click", () => startCreate(day, gap.start, gap.end));
        col.appendChild(free);
      });

      body.appendChild(col);
    });

    events.forEach((ev) => {
      const col = body.querySelector(`[data-day="${ev.day}"]`);
      if (!col) return;
      const top = (ev.start - DAY_START) * PX_PER_MIN;
      const heightPx = Math.max((ev.end - ev.start) * PX_PER_MIN - 3, 26);
      const el = document.createElement("button");
      el.type = "button";
      el.className = `cal-event color-${ev.color}${ev.kind === "activity" ? " is-custom" : ""}`;
      el.style.top = `${top}px`;
      el.style.height = `${heightPx}px`;
      el.setAttribute(
        "aria-label",
        `${ev.name}, ${DAY_NAMES[ev.day]} ${minsToLabel(ev.start)}–${minsToLabel(ev.end)}`
      );
      el.innerHTML = `
        <span class="cal-event-time">${minsToLabel(ev.start)} – ${minsToLabel(ev.end)}</span>
        <span class="cal-event-title">${escapeHtml(ev.short || ev.name)}</span>
        <span class="cal-event-room">${escapeHtml(ev.room || "")}</span>
      `;
      el.addEventListener("click", () => openEditor(ev.id));
      col.appendChild(el);
    });

    placeNowLine(body);
  }

  function placeNowLine(body) {
    const now = new Date();
    const jsDay = now.getDay(); // 0 Sun … 6 Sat
    const ourDay = jsDay === 0 ? 0 : jsDay + 1; // Mon=2 … Sat=7, Sun=0
    const mins = now.getHours() * 60 + now.getMinutes();
    if (mins < DAY_START || mins > DAY_END) return;
    const col = body.querySelector(`[data-day="${ourDay}"]`);
    if (!col) return;
    const line = document.createElement("div");
    line.className = "cal-now";
    line.style.top = `${(mins - DAY_START) * PX_PER_MIN}px`;
    line.innerHTML = `<span class="cal-now-dot"></span>`;
    col.appendChild(line);
  }

  function fillFreeSlots() {
    const list = document.getElementById("freeSlotsList");
    if (!list) return;
    const gaps = DAYS.flatMap((d) => freeSlotsForDay(d));
    // Chỉ hiện khung trống trong giờ học thường (07–21) để gọn, vẫn đủ để bấm
    const useful = gaps.filter((g) => g.end > 7 * 60 && g.start < 21 * 60);
    const show = useful.length ? useful : gaps.slice(0, 12);
    if (!show.length) {
      list.innerHTML = `<li class="free-empty">Không còn khung trống ≥ ${MIN_GAP} phút.</li>`;
      return;
    }
    list.innerHTML = show
      .slice(0, 20)
      .map(
        (g) => `
      <li>
        <button type="button" class="free-item" data-day="${g.day}" data-start="${g.start}" data-end="${g.end}">
          <strong>${DAY_NAMES[g.day]}</strong>
          <small>${minsToLabel(g.start)} – ${minsToLabel(g.end)} · ${g.end - g.start} phút</small>
        </button>
      </li>`
      )
      .join("");

    list.querySelectorAll(".free-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        startCreate(
          Number(btn.dataset.day),
          Number(btn.dataset.start),
          Number(btn.dataset.end)
        );
      });
    });
  }

  function fillLists() {
    const courseList = document.getElementById("courseLegend");
    const activityList = document.getElementById("customList");
    const courses = events.filter((e) => e.kind === "course");
    const activities = events.filter((e) => e.kind === "activity");

    if (courseList) {
      courseList.innerHTML = courses.length
        ? courses
            .map(
              (c) => `
          <li>
            <button type="button" class="legend-item color-${c.color}" data-id="${c.id}">
              <span class="legend-swatch"></span>
              <span>
                <strong>${escapeHtml(c.short || c.name)}</strong>
                <small>${DAY_NAMES[c.day]} · ${minsToLabel(c.start)}–${minsToLabel(c.end)}</small>
              </span>
            </button>
          </li>`
            )
            .join("")
        : `<li class="free-empty">Chưa có môn học.</li>`;

      courseList.querySelectorAll("[data-id]").forEach((btn) => {
        btn.addEventListener("click", () => openEditor(btn.dataset.id));
      });
    }

    if (activityList) {
      activityList.innerHTML = activities.length
        ? activities
            .map(
              (e) => `
          <li>
            <button type="button" class="legend-item color-${e.color}" data-id="${e.id}">
              <span class="legend-swatch"></span>
              <span>
                <strong>${escapeHtml(e.name)}</strong>
                <small>${DAY_NAMES[e.day]} · ${minsToLabel(e.start)}–${minsToLabel(e.end)}</small>
              </span>
            </button>
          </li>`
            )
            .join("")
        : `<li class="free-empty">Chưa có hoạt động tự thêm.</li>`;

      activityList.querySelectorAll("[data-id]").forEach((btn) => {
        btn.addEventListener("click", () => openEditor(btn.dataset.id));
      });
    }
  }

  function fillStats() {
    const el = document.getElementById("scheduleStats");
    if (!el) return;
    const courses = events.filter((e) => e.kind === "course");
    const credits = courses.reduce((s, c) => s + (Number(c.credits) || 0), 0);
    const acts = events.filter((e) => e.kind === "activity").length;
    el.textContent = `${courses.length} môn · ${credits} tín chỉ · ${acts} hoạt động · Thứ 2–CN · 01:00–24:00`;
  }

  function setFormMode(mode) {
    const title = document.getElementById("formTitle");
    const submit = document.getElementById("formSubmit");
    const cancel = document.getElementById("formCancel");
    const kindWrap = document.getElementById("kindWrap");
    if (title) title.textContent = mode === "edit" ? "Chỉnh sửa lịch" : "Tự thêm lịch";
    if (submit) submit.textContent = mode === "edit" ? "Lưu thay đổi" : "Thêm vào lịch";
    if (cancel) cancel.hidden = mode !== "edit";
    if (kindWrap) kindWrap.hidden = mode === "edit";
  }

  function fillForm(data) {
    document.getElementById("eventId").value = data.id || "";
    document.getElementById("eventKind").value = data.kind || "activity";
    document.getElementById("eventName").value = data.name || "";
    document.getElementById("eventCode").value = data.code || "";
    document.getElementById("eventCredits").value = data.credits ?? "";
    document.getElementById("eventDay").value = String(data.day ?? 2);
    document.getElementById("eventStart").value = minsToLabel(data.start ?? 12 * 60 + 20).slice(0, 5);
    const endLabel = minsToLabel(data.end ?? 13 * 60);
    document.getElementById("eventEnd").value = endLabel === "24:00" ? "23:59" : endLabel.slice(0, 5);
    document.getElementById("eventPlace").value = data.room || "";
    document.getElementById("eventTeacher").value = data.teacher || "";
    document.getElementById("eventNote").value = data.note || "";
    document.getElementById("eventColor").value = data.color || "custom";
    toggleCourseFields();
  }

  function toggleCourseFields() {
    const kind = document.getElementById("eventKind").value;
    const courseFields = document.getElementById("courseFields");
    if (courseFields) courseFields.hidden = kind !== "course";
  }

  function startCreate(day, start, end) {
    editingId = null;
    setFormMode("create");
    fillForm({
      kind: "activity",
      name: "",
      day,
      start,
      end: Math.min(start + 60, end),
      room: "",
      teacher: "",
      note: "",
      color: "custom",
      code: "",
      credits: 0,
    });
    setMsg("");
    const form = document.getElementById("addEventForm");
    form?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    form?.classList.add("form-flash");
    setTimeout(() => form?.classList.remove("form-flash"), 700);
    document.getElementById("eventName")?.focus();
  }

  function openEditor(id) {
    const ev = events.find((e) => e.id === id);
    if (!ev) return;
    editingId = id;
    setFormMode("edit");
    fillForm(ev);
    setMsg("Đang chỉnh sửa — đổi xong bấm Lưu thay đổi.");
    const form = document.getElementById("addEventForm");
    form?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    form?.classList.add("form-flash");
    setTimeout(() => form?.classList.remove("form-flash"), 700);
  }

  function overlapsOther(day, start, end, ignoreId) {
    return events.some((e) => {
      if (ignoreId && e.id === ignoreId) return false;
      if (e.day !== day) return false;
      return start < e.end && end > e.start;
    });
  }

  function readForm() {
    const kind = document.getElementById("eventKind").value;
    const name = document.getElementById("eventName").value.trim();
    const day = Number(document.getElementById("eventDay").value);
    let start = labelToMins(document.getElementById("eventStart").value);
    let end = labelToMins(document.getElementById("eventEnd").value);
    // time input max is 23:59 — treat 23:59 as end-of-day option when needed
    if (document.getElementById("eventEnd").value === "23:59" && end === 23 * 60 + 59) {
      // keep as 23:59 unless user wants 24:00 — allow 23:59
    }
    const room = document.getElementById("eventPlace").value.trim();
    const teacher = document.getElementById("eventTeacher").value.trim();
    const note = document.getElementById("eventNote").value.trim();
    const code = document.getElementById("eventCode").value.trim();
    const credits = Number(document.getElementById("eventCredits").value) || 0;
    const color = document.getElementById("eventColor").value || "custom";
    const id = document.getElementById("eventId").value || `e_${Date.now()}`;

    return { kind, name, day, start, end, room, teacher, note, code, credits, color, id };
  }

  function setMsg(text, isError) {
    const msg = document.getElementById("formMsg");
    if (!msg) return;
    msg.textContent = text || "";
    msg.classList.toggle("is-error", !!isError);
  }

  function setupForm() {
    const form = document.getElementById("addEventForm");
    const daySelect = document.getElementById("eventDay");
    if (daySelect) daySelect.innerHTML = dayOptionsHtml(2);

    document.getElementById("eventKind")?.addEventListener("change", toggleCourseFields);

    document.getElementById("formCancel")?.addEventListener("click", () => {
      editingId = null;
      setFormMode("create");
      fillForm({
        kind: "activity",
        name: "",
        day: 2,
        start: 12 * 60 + 20,
        end: 13 * 60,
        room: "",
        teacher: "",
        note: "",
        color: "custom",
      });
      setMsg("Đã hủy chỉnh sửa.");
    });

    document.getElementById("resetDefaults")?.addEventListener("click", () => {
      if (!confirm("Khôi phục lịch môn học mặc định? Hoạt động tự thêm cũng sẽ mất.")) return;
      events = cloneDefaults();
      saveEvents();
      editingId = null;
      setFormMode("create");
      setMsg("Đã khôi phục lịch mặc định.");
      refresh();
    });

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = readForm();
      if (!data.name) {
        setMsg("Hãy đặt tên.", true);
        return;
      }
      if (data.start == null || data.end == null) {
        setMsg("Giờ không hợp lệ.", true);
        return;
      }
      if (data.start < DAY_START || data.end > DAY_END) {
        setMsg("Chỉ trong khung 01:00 – 24:00.", true);
        return;
      }
      if (data.end - data.start < 15) {
        setMsg("Thời lượng tối thiểu 15 phút.", true);
        return;
      }
      if (overlapsOther(data.day, data.start, data.end, editingId)) {
        setMsg("Trùng giờ với lịch khác. Đổi giờ hoặc thứ.", true);
        return;
      }

      const short =
        data.name.length > 18 ? `${data.name.slice(0, 16)}…` : data.name;

      if (editingId) {
        const idx = events.findIndex((x) => x.id === editingId);
        if (idx === -1) {
          setMsg("Không tìm thấy mục để sửa.", true);
          return;
        }
        const prev = events[idx];
        events[idx] = normalizeEvent({
          ...prev,
          ...data,
          id: prev.id,
          kind: prev.kind,
          short,
        });
        setMsg("Đã lưu thay đổi.");
      } else {
        events.push(
          normalizeEvent({
            ...data,
            id: `e_${Date.now()}`,
            short,
            color: data.color || COLORS[events.length % COLORS.length],
          })
        );
        setMsg("Đã thêm vào lịch.");
      }

      saveEvents();
      editingId = null;
      setFormMode("create");
      fillForm({
        kind: "activity",
        name: "",
        day: 2,
        start: 12 * 60 + 20,
        end: 13 * 60,
        room: "",
        teacher: "",
        note: "",
        color: "custom",
      });
      refresh();
    });

    document.getElementById("deleteCurrent")?.addEventListener("click", () => {
      if (!editingId) {
        setMsg("Chọn một mục trên lịch rồi mới xóa.", true);
        return;
      }
      if (!confirm("Xóa mục này khỏi lịch?")) return;
      events = events.filter((e) => e.id !== editingId);
      saveEvents();
      editingId = null;
      setFormMode("create");
      setMsg("Đã xóa.");
      fillForm({
        kind: "activity",
        name: "",
        day: 2,
        start: 12 * 60 + 20,
        end: 13 * 60,
        room: "",
        teacher: "",
        note: "",
        color: "custom",
      });
      refresh();
    });
  }

  function refresh() {
    fillStats();
    fillLists();
    fillFreeSlots();
    buildGrid();
  }

  buildHeader();
  setupForm();
  setFormMode("create");
  refresh();
})();
