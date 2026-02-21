(function () {
  'use strict';

  const MENU_CSV_URL = 'data/menu.csv';
  const SAMPLE_IMAGE_PATTERN = 'data/sample-'; // 若有 sample-1.jpg ~ sample-N.jpg 可隨機使用
  const SAMPLE_IMAGE_COUNT = 8; // 預期 sample-1.jpg ... sample-8.jpg，若不存在則用 placeholder

  let menuItems = [];
  let selectedCategory = '全部';
  let selectedSubcategory = null;

  const categoryOrder = [
    '前菜', '沙拉', '湯品', '義大利麵', '燉飯', '比薩', '帕里尼', '方餃', '主菜', '配菜', '飲品', '甜點'
  ];

  function parseCSV(text) {
    const raw = text.replace(/^\uFEFF/, '').trim();
    const lines = raw.split(/\r?\n/);
    if (lines.length < 2) return [];
    const headers = lines[0].split(',').map(h => h.trim());
    const rows = [];
    for (let i = 1; i < lines.length; i++) {
      const values = parseCSVLine(lines[i]);
      const row = {};
      headers.forEach((h, j) => { row[h] = (values[j] || '').trim(); });
      rows.push(row);
    }
    return rows;
  }

  function parseCSVLine(line) {
    const result = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (c === '"') {
        inQuotes = !inQuotes;
      } else if (c === ',' && !inQuotes) {
        result.push(current);
        current = '';
      } else {
        current += c;
      }
    }
    result.push(current);
    return result;
  }

  function isVegetarian(item) {
    const tag = (item.飲食標籤 || '');
    if (tag.includes('非素食')) return false;
    return tag.includes('蛋奶素') || tag.includes('全素') || tag.includes('純素');
  }

  function getFilteredItems() {
    if (selectedCategory === '全部') return menuItems;
    if (selectedCategory === '素食') return menuItems.filter(isVegetarian);
    if (selectedCategory === '套餐組合') {
      // 套餐尚未有資料，回傳空陣列
      return [];
    }
    return menuItems.filter(item => item.類別 === selectedCategory);
  }

  function getItemImageUrl(item) {
    const idx = (item.料號 || '').split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
    const sampleNum = (idx % SAMPLE_IMAGE_COUNT) + 1;
    return `${SAMPLE_IMAGE_PATTERN}sample-${sampleNum}.jpg`;
  }

  function getPlaceholderImageUrl(item) {
    const seed = encodeURIComponent(item.料號 || item.品名 || '');
    return `https://picsum.photos/seed/${seed}/400/300`;
  }


  function renderMenuGrid(items) {
    const grid = document.getElementById('menu-grid');
    const loading = document.getElementById('menu-loading');
    if (loading) loading.remove();

    grid.innerHTML = '';

    if (items.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'menu-empty';
      empty.textContent = selectedCategory === '套餐組合' ? '套餐組合敬請期待' : '此分類暫無餐點';
      grid.appendChild(empty);
      return;
    }

    items.forEach(item => {
      const card = document.createElement('article');
      card.className = 'menu-card';
      card.setAttribute('data-id', item.料號 || '');

      const sampleUrl = getItemImageUrl(item);
      const placeholderUrl = getPlaceholderImageUrl(item);

      card.innerHTML =
        '<div class="menu-card-image-wrap">' +
        '<img src="' + sampleUrl + '" alt="" loading="lazy" data-fallback="' + placeholderUrl + '">' +
        '</div>' +
        '<div class="menu-card-body">' +
        '<h3 class="menu-card-name">' + escapeHtml(item.品名 || '') + '</h3>' +
        '<p class="menu-card-desc">' + escapeHtml(item.描述 || '') + '</p>' +
        '<div class="menu-card-meta">' +
        '<span class="menu-card-price">NT$ ' + (item.價格TWD || '0') + '</span>' +
        '<button type="button" class="btn-add">加入購物車</button>' +
        '</div>' +
        '</div>';

      const img = card.querySelector('img');
      img.addEventListener('error', function () {
        const fallback = this.getAttribute('data-fallback');
        if (fallback) {
          this.src = fallback;
          this.removeAttribute('data-fallback');
        }
      });

      grid.appendChild(card);
    });
  }

  function escapeHtml(s) {
    const div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
  }

  function buildCategoryTabs() {
    const container = document.querySelector('.category-tabs');
    const vegetarianTab = container.querySelector('[data-category="素食"]');
    categoryOrder.forEach(cat => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'category-tab';
      btn.setAttribute('data-category', cat);
      btn.setAttribute('role', 'tab');
      btn.textContent = cat;
      container.insertBefore(btn, vegetarianTab);
    });
  }

  function setActiveCategoryTab(category) {
    document.querySelectorAll('.category-tab').forEach(t => {
      t.classList.toggle('active', t.getAttribute('data-category') === category);
    });
  }

  function setSubcategoryVisibility(show) {
    const el = document.getElementById('subcategory-tabs');
    if (el) {
      el.classList.toggle('subcategory-hidden', !show);
      el.setAttribute('aria-hidden', !show);
    }
  }

  function initCategoryHandlers() {
    buildCategoryTabs();

    document.querySelectorAll('.category-tab').forEach(tab => {
      tab.addEventListener('click', function () {
        selectedCategory = this.getAttribute('data-category');
        selectedSubcategory = selectedCategory === '套餐組合' ? null : null;
        setActiveCategoryTab(selectedCategory);
        setSubcategoryVisibility(selectedCategory === '套餐組合');
        renderMenuGrid(getFilteredItems());
      });
    });

    document.querySelectorAll('.subcategory-tab').forEach(tab => {
      tab.addEventListener('click', function () {
        document.querySelectorAll('.subcategory-tab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        selectedSubcategory = this.getAttribute('data-sub');
        renderMenuGrid(getFilteredItems());
      });
    });
  }

  function initAddToCartPlaceholder() {
    document.getElementById('menu-grid').addEventListener('click', function (e) {
      if (e.target.classList.contains('btn-add')) {
        e.preventDefault();
        // 僅版面，不實作實際加入購物車
      }
    });
  }

  function loadMenu() {
    fetch(MENU_CSV_URL)
      .then(res => {
        if (!res.ok) throw new Error('無法載入菜單');
        return res.text();
      })
      .then(text => {
        menuItems = parseCSV(text);
        initCategoryHandlers();
        initAddToCartPlaceholder();
        renderMenuGrid(getFilteredItems());
      })
      .catch(() => {
        const grid = document.getElementById('menu-grid');
        const loading = document.getElementById('menu-loading');
        if (loading) loading.remove();
        grid.innerHTML = '<div class="menu-empty">無法載入菜單，請確認 data/menu.csv 是否存在。</div>';
      });
  }

  loadMenu();
})();
