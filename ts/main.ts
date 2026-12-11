// query the DOM element to add an event listener
const $navLinks = document.querySelector('.nav-links');
const $navElement = document.querySelectorAll('.nav-element');
const $view = document.querySelectorAll('.view');
const $heartIcon = document.querySelector('.heart-icon');
const $userIcon = document.querySelector('.user-icon');

if (!$navLinks) throw new Error('$navLinks query failed.');
if (!$navElement || !$view)
  throw new Error('$navElement or $view query failed.');
if (!$heartIcon || !$userIcon)
  throw new Error('$heartIcon or $userIcon query failed.');

// add an eventListener to the nav-bar
$navLinks.addEventListener('click', (event) => {
  const $eventTarget = event.target as HTMLAnchorElement;
  swapView($eventTarget);
});

// Define a function to swap views and update the color of nav elements
function swapView(eventTarget: HTMLAnchorElement): void {
  // to update color of nav-elements
  if (eventTarget.matches('.nav-element.cursor')) {
    for (let i = 0; i < $navElement.length; i++) {
      if (eventTarget === $navElement[i]) {
        $navElement[i].classList.add('active-nav-element');
      } else {
        $navElement[i].classList.remove('active-nav-element');
        $heartIcon?.classList.remove('active-icon');
      }
    }
  } else if (eventTarget === $heartIcon) {
    $heartIcon.classList.add('active-icon');
    for (let i = 0; i < $navElement.length; i++) {
      $navElement[i].classList.remove('active-nav-element');
    }
  } else if (eventTarget === $userIcon) {
    $heartIcon?.classList.remove('active-icon');
    for (let i = 0; i < $navElement.length; i++) {
      $navElement[i].classList.remove('active-nav-element');
    }
  }

  // to swap views
  if (eventTarget.matches('.nav-element.cursor')) {
    const $dataView = eventTarget.dataset.view;
    for (let i = 0; i < $view.length; i++) {
      if ($view[i].getAttribute('data-view') !== $dataView) {
        $view[i].classList.add('hidden');
      } else {
        $view[i].classList.remove('hidden');
      }
    }
  } else if (eventTarget === $heartIcon) {
    showView('favorites-page');
  } else if (eventTarget === $userIcon) {
    // There are no accounts yet, so the profile icon opens "Page coming soon"
    showView('coming-soon-page');
  }
}

// Show one page (view) by its data-view name, hide the others, and
// highlight the matching nav element if there is one
function showView(viewName: string): void {
  for (let i = 0; i < $view.length; i++) {
    if ($view[i].getAttribute('data-view') === viewName) {
      $view[i].classList.remove('hidden');
    } else {
      $view[i].classList.add('hidden');
    }
  }
  for (let i = 0; i < $navElement.length; i++) {
    const $nav = $navElement[i] as HTMLElement;
    if ($nav.dataset.view === viewName) {
      $nav.classList.add('active-nav-element');
    } else {
      $nav.classList.remove('active-nav-element');
    }
  }
  if (viewName === 'favorites-page') {
    $heartIcon?.classList.add('active-icon');
    renderFavorites();
  } else {
    $heartIcon?.classList.remove('active-icon');
  }
}

// Footer links: open the page named in data-footer-view, then scroll to the
// section in data-footer-section (or to the top of the page)
const $footer = document.querySelector('footer');
if (!$footer) throw new Error('$footer query failed.');

$footer.addEventListener('click', (event: Event) => {
  const $link = (event.target as HTMLElement).closest('[data-footer-view]');
  if (!$link) return;
  event.preventDefault();

  const $footerLink = $link as HTMLElement;
  showView($footerLink.dataset.footerView ?? 'home-page');

  const sectionSelector = $footerLink.dataset.footerSection;
  const $section = sectionSelector
    ? document.querySelector(sectionSelector)
    : null;
  if ($section) {
    $section.scrollIntoView({ behavior: 'smooth' });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});

// Query for dropdown for log options
const $dropdownBtn = document.getElementById('log-options');
const $dropdownMenu = document.getElementById('dropdown');
const $toggleArrow = document.getElementById('arrow');

if (!$dropdownBtn) throw new Error('$dropdownBtn query failed');
if (!$dropdownMenu) throw new Error('$dropdownMenu query failed');
if (!$toggleArrow) throw new Error('$toggleArrow query failed');

// Query for log option views
const $addLogView = document.querySelector('.add-log-view');
const $viewLogView = document.querySelector('.view-log-view');
if (!$addLogView || !$viewLogView)
  throw new Error('$logView or $viewLogView query failed');

// Toggle dropdown function
const toggleDropdown = function (): void {
  $dropdownMenu.classList.toggle('show');
  $toggleArrow.classList.toggle('arrow');
};

// Toggle dropdown open/close when dropdown button is clicked
$dropdownBtn.addEventListener('click', (event) => {
  event.stopPropagation();
  toggleDropdown();
});

// Query log options btns
const $addLogBtn = document.getElementById('add-log');
const $viewLogBtn = document.getElementById('view-logbook');
if (!$addLogBtn || !$viewLogBtn)
  throw new Error('$addLogBtn or $viewLogBtn query failed.');

// Listen for an event on log options
$addLogBtn.addEventListener('click', () => {
  for (let i = 0; i < $navElement.length; i++) {
    $navElement[i].classList.remove('active-nav-element');
  }
  for (let i = 0; i < $view.length; i++) {
    $view[i].classList.add('hidden');
  }
  $addLogView.classList.remove('hidden');
  $diveLogForm.reset();
});

$viewLogBtn.addEventListener('click', () => {
  for (let i = 0; i < $navElement.length; i++) {
    $navElement[i].classList.remove('active-nav-element');
  }
  for (let i = 0; i < $view.length; i++) {
    $view[i].classList.add('hidden');
  }
  $viewLogView.classList.remove('hidden');
});

// Close dropdown when dom element is clicked
document.documentElement.addEventListener('click', function () {
  if ($dropdownMenu.classList.contains('show')) {
    toggleDropdown();
  }
});

// define a function for the carousel
function initializeCarousel(
  siteContainerSelector: string,
  centerContainerSelector: string,
): void {
  const $siteContainer = document.querySelector(
    siteContainerSelector,
  ) as HTMLElement;

  const $centerContainer = document.querySelector(
    centerContainerSelector,
  ) as HTMLElement;

  const $siteCards = document.querySelectorAll(
    '.carousel-card',
  ) as NodeListOf<HTMLElement>;

  const $centerCards = document.querySelectorAll(
    '.carousel-center-card',
  ) as NodeListOf<HTMLElement>;

  const $sitePrevButton = $siteContainer.querySelector(
    '#angle-left',
  ) as HTMLElement;
  const $siteNextButton = $siteContainer.querySelector(
    '#angle-right',
  ) as HTMLElement;

  const $centerPrevButton = $centerContainer.querySelector(
    '#angle-left2',
  ) as HTMLElement;
  const $centerNextButton = $centerContainer.querySelector(
    '#angle-right2',
  ) as HTMLElement;

  if (!$siteContainer) throw new Error('$siteContainer query failed');
  if (!$centerContainer) throw new Error('$centerContainer query failed');

  if (!$siteCards) throw new Error('$siteCards query failed');
  if (!$centerCards) throw new Error('$centerCards query failed');

  if (!$sitePrevButton) throw new Error('$sitePrevButton query failed');
  if (!$siteNextButton) throw new Error('$siteNextButton query failed');

  if (!$centerPrevButton) throw new Error('$centerPrevButton query failed');
  if (!$centerNextButton) throw new Error('$centerNextButton query failed');

  let currentSiteIndex: number = 0;
  let currentCenterIndex: number = 0;
  let visibleCards: number = window.innerWidth <= 768 ? 3 : 5;
  const totalCards: number = $siteCards.length;
  let interval: number | undefined;

  function updateVisibleCards(): void {
    visibleCards = window.innerWidth <= 768 ? 3 : 5;
    updateCarousel(currentSiteIndex, 'site');
    updateCarousel(currentCenterIndex, 'center');
  }

  function updateCarousel(index: number, type: string): void {
    if (type === 'site') {
      $siteCards.forEach((card, i) => {
        if (i >= index && i < index + visibleCards) {
          card.classList.remove('carousel-hidden');
          card.classList.remove('carousel-hidden-desktop');
        } else {
          card.classList.add('carousel-hidden');
          card.classList.add('carousel-hidden-desktop');
        }
      });
    } else {
      $centerCards.forEach((card, i) => {
        if (i >= index && i < index + visibleCards) {
          card.classList.remove('carousel-hidden');
          card.classList.remove('carousel-hidden-desktop');
        } else {
          card.classList.add('carousel-hidden');
          card.classList.add('carousel-hidden-desktop');
        }
      });
    }
  }

  function autoSlide(): void {
    if (interval !== undefined) clearInterval(interval);
    interval = window.setInterval(() => {
      currentSiteIndex =
        (currentSiteIndex + 1) % (totalCards - visibleCards + 1);
      currentCenterIndex =
        (currentCenterIndex + 1) % (totalCards - visibleCards + 1);

      updateCarousel(currentSiteIndex, 'site');
      updateCarousel(currentCenterIndex, 'center');
    }, 3000);
  }

  $sitePrevButton.addEventListener('click', () => {
    if (interval !== undefined) clearInterval(interval);
    currentSiteIndex = Math.max(0, currentSiteIndex - 1);
    updateCarousel(currentSiteIndex, 'site');
    autoSlide();
  });

  $siteNextButton.addEventListener('click', () => {
    if (interval !== undefined) clearInterval(interval);
    currentSiteIndex = Math.min(
      totalCards - visibleCards,
      currentSiteIndex + 1,
    );
    updateCarousel(currentSiteIndex, 'site');
    autoSlide();
  });

  $centerPrevButton.addEventListener('click', () => {
    if (interval !== undefined) clearInterval(interval);
    currentCenterIndex = Math.max(0, currentCenterIndex - 1);
    updateCarousel(currentCenterIndex, 'center');
    autoSlide();
  });

  $centerNextButton.addEventListener('click', () => {
    if (interval !== undefined) clearInterval(interval);
    currentCenterIndex = Math.min(
      totalCards - visibleCards,
      currentCenterIndex + 1,
    );
    updateCarousel(currentCenterIndex, 'center');
    autoSlide();
  });

  window.addEventListener('resize', updateVisibleCards);

  updateVisibleCards();
  autoSlide();
}

initializeCarousel('#dive-sites-carousel', '#dive-centers-carousel'); // calling the carousel function

// query the form element and the select element to access user select
const $form = document.querySelector('.country-form');
const $select = document.querySelector('#country') as HTMLSelectElement;

if (!$form) throw new Error('$form query failed');
if (!$select) throw new Error('$select query failed');

// add an event listener to form to handle submit
$form.addEventListener('submit', (event: Event) => {
  event.preventDefault();

  const selectedCountry: string = $select.value;

  // Start loading the dive sites, dive centers and weather
  fetchData(selectedCountry);
  const $tip = document.querySelector('.dive-center-tip');
  if (!$tip) throw new Error('$tip query failed.');
  $tip.classList.remove('hidden');
});

// Declare the Dive Site response data type
interface SiteData {
  name: string;
  ocean: string;
  location: string;
  region: string;
}

// Declare the Dive Center response data type
interface CentersData {
  name: string;
  location: string;
  type: string;
}

// Declare the Weather response data type
interface WeatherData {
  date: string[];
  minTemp: number[];
  maxTemp: number[];
  uvIndex: number[];
  precipitation: number[];
  windSpeed: number[];
  windGusts: number[];
}

// Query the three table bodies once so every function below can use them
const $siteTbody = document.querySelector('.site-tbody') as HTMLElement;
const $centerTbody = document.querySelector('.center-tbody') as HTMLElement;
const $weatherTbody = document.querySelector('.weather-tbody') as HTMLElement;
if (!$siteTbody) throw new Error('$siteTbody query failed');
if (!$centerTbody) throw new Error('$centerTbody query failed');
if (!$weatherTbody) throw new Error('$weatherTbody query failed');

// Remember which country was asked for last, so a slow reply for an
// earlier search can't replace the results of a newer one
let latestCountry = '';

// Show loading messages, then load the three tables at the same time
function fetchData(country: string): void {
  latestCountry = country;

  // "Country" is still selected: show the placeholders and don't call any API
  if (country === 'default') {
    showTableMessage(
      $siteTbody,
      5,
      'Select a country to view Dive Sites Information',
    );
    showTableMessage(
      $centerTbody,
      4,
      'Select a country to view Dive Centers Information',
    );
    showTableMessage(
      $weatherTbody,
      7,
      'Select a country to view Weather Information',
    );
    return;
  }

  showTableMessage($siteTbody, 5, 'Loading dive sites...');
  showTableMessage($centerTbody, 4, 'Loading dive centers...');
  showTableMessage($weatherTbody, 7, 'Loading weather...');

  // These are not awaited one after another, so a slow dive centers
  // request no longer holds up the dive sites or the weather
  loadDiveSites(country);
  loadDiveCenters(country);
  loadWeather(country);
}

// An error that remembers the HTTP status code (for example 429)
class HttpError extends Error {
  status: number;

  constructor(status: number) {
    super(`HTTP error! Status: ${status}`);
    this.status = status;
  }
}

// Fetch a URL and return the JSON, or throw an HttpError if it failed
async function getJSON(url: string, options?: RequestInit): Promise<any> {
  const response = await fetch(url, options);
  if (!response.ok) throw new HttpError(response.status);
  return await response.json();
}

// The friendly message to show in a table when its request failed.
// RapidAPI answers 429 when the free plan's request limit is used up.
function errorMessage(what: string, error: unknown): string {
  if (error instanceof HttpError && error.status === 429) {
    return 'Live data limit reached for today. Try one of the popular countries.';
  }
  return `${what} couldn't be loaded right now. Please try again later.`;
}

// Saved results for popular countries live in the repo (data/*.json), so
// those countries never use up the free API requests
const savedFiles: Record<string, Promise<Record<string, any[]>> | undefined> =
  {};

async function getSavedResults(
  file: string,
  country: string,
): Promise<any[] | undefined> {
  if (!savedFiles[file]) {
    // Load each file only once. If it can't load, use the API this time,
    // and forget the failure so the next search tries the file again.
    savedFiles[file] = getJSON(file).catch((error) => {
      console.error(error);
      savedFiles[file] = undefined;
      return {};
    });
  }
  const saved = await savedFiles[file];
  return saved?.[country];
}

// Each visitor's browser also remembers results it already fetched for a
// week, so searching the same country again doesn't use another request
const browserCacheDays = 7;

function readBrowserCache(key: string): any[] | undefined {
  try {
    const stored = localStorage.getItem(key);
    if (!stored) return undefined;
    const entry = JSON.parse(stored);
    const ageInDays = (Date.now() - entry.savedAt) / (1000 * 60 * 60 * 24);
    if (ageInDays > browserCacheDays || !Array.isArray(entry.items)) {
      return undefined;
    }
    return entry.items;
  } catch {
    return undefined;
  }
}

function writeBrowserCache(key: string, items: any[]): void {
  try {
    localStorage.setItem(key, JSON.stringify({ savedAt: Date.now(), items }));
  } catch {
    // Storage can be full or turned off; the site still works without it
  }
}

// Request the dive sites for a country from the API
async function getDiveSites(country: string): Promise<SiteData[]> {
  // 1. Saved in the repo? 2. Already in this browser? 3. Ask the API.
  const saved = await getSavedResults('data/dive-sites.json', country);
  if (saved) return saved as SiteData[];
  const cacheKey = `aquaquest-sites-${country}`;
  const cached = readBrowserCache(cacheKey);
  if (cached) return cached as SiteData[];

  const url = `https://world-scuba-diving-sites-api.p.rapidapi.com/divesites?query=${encodeURIComponent(country)}`;
  const options = {
    method: 'GET',
    headers: {
      'x-rapidapi-key': '19049dc8b8mshabc64b184d913e7p119f99jsnc1edc9cdf914',
      'x-rapidapi-host': 'world-scuba-diving-sites-api.p.rapidapi.com',
    },
  };
  const result = await getJSON(url, options);
  if (!result || !Array.isArray(result.data)) {
    throw new Error('Dive sites response had no data');
  }
  // Only the first 10 are shown, so only those are remembered
  const diveSites = (result.data as SiteData[]).slice(0, 10).map((site) => ({
    name: site.name,
    ocean: site.ocean,
    location: site.location,
    region: site.region,
  }));
  writeBrowserCache(cacheKey, diveSites);
  return diveSites;
}

// Request the dive centers for a country from the API
async function getDiveCenters(country: string): Promise<CentersData[]> {
  // 1. Saved in the repo? 2. Already in this browser? 3. Ask the API.
  const saved = await getSavedResults('data/dive-centers.json', country);
  if (saved) return saved as CentersData[];
  const cacheKey = `aquaquest-centers-${country}`;
  const cached = readBrowserCache(cacheKey);
  if (cached) return cached as CentersData[];

  const url = `https://world-dive-centres-api.p.rapidapi.com/divecentres?query=${encodeURIComponent(country)}`;
  const options = {
    method: 'GET',
    headers: {
      'x-rapidapi-key': 'a94ad0ffc1msha4f057f28cdacdap142d8cjsnb40cd9745386',
      'x-rapidapi-host': 'world-dive-centres-api.p.rapidapi.com',
    },
  };
  const result = await getJSON(url, options);
  if (!result || !Array.isArray(result.data)) {
    throw new Error('Dive centers response had no data');
  }
  // Only the first 10 are shown, so only those are remembered
  const diveCenters = (result.data as CentersData[])
    .slice(0, 10)
    .map((center) => ({
      name: center.name,
      location: center.location,
      type: center.type,
    }));
  writeBrowserCache(cacheKey, diveCenters);
  return diveCenters;
}

// Load the dive sites and show them, or show a message if it fails
async function loadDiveSites(country: string): Promise<void> {
  try {
    const diveSitesData = await getDiveSites(country);
    if (country !== latestCountry) return;
    renderDiveSites(diveSitesData);
  } catch (error) {
    console.error(error);
    if (country !== latestCountry) return;
    showTableMessage($siteTbody, 5, errorMessage('Dive sites', error));
  }
}

// Load the dive centers and show them, or show a message if it fails
async function loadDiveCenters(country: string): Promise<void> {
  try {
    const diveCentersData = await getDiveCenters(country);
    if (country !== latestCountry) return;
    renderDiveCenters(diveCentersData);
  } catch (error) {
    console.error(error);
    if (country !== latestCountry) return;
    showTableMessage($centerTbody, 4, errorMessage('Dive centers', error));
  }
}

// Fill the dive sites table
function renderDiveSites(diveSitesData: SiteData[]): void {
  if (!$siteTbody) throw new Error('$siteTbody query failed');
  $siteTbody.textContent = '';
  shownSites = diveSitesData;

  if (diveSitesData.length === 0) {
    showTableMessage($siteTbody, 5, 'No dive sites found for this country.');
    return;
  }

  // Access the first 10 or the total dive sites (whichever is lower)
  const lastIndex = diveSitesData.length > 10 ? 10 : diveSitesData.length;
  for (let i = 0; i < lastIndex; i++) {
    const diveSites: SiteData = {
      name: diveSitesData[i].name,
      ocean: diveSitesData[i].ocean,
      location: diveSitesData[i].location,
      region: diveSitesData[i].region,
    };

    // Create the DOM tree to successfully handle and output the object
    const $tr = document.createElement('tr');
    const $tdSiteName = document.createElement('td');
    $tdSiteName.textContent = diveSites.name;
    $tdSiteName.className = 'site-tbody-data border-left';

    const $tdOcean = document.createElement('td');
    $tdOcean.textContent = diveSites.ocean;
    $tdOcean.className = 'site-tbody-data';

    const $tdLocation = document.createElement('td');
    $tdLocation.textContent = diveSites.location;
    $tdLocation.className = 'site-tbody-data';

    const $tdRegion = document.createElement('td');
    $tdRegion.textContent = diveSites.region;
    $tdRegion.className = 'site-tbody-data';

    const $tdHeart = renderHeartCell('site', diveSites, i);
    $tdHeart.className = 'site-tbody-data border-right';

    if (i === lastIndex - 1) {
      $tdSiteName.classList.add('border-bottom');
      $tdOcean.classList.add('border-bottom');
      $tdLocation.classList.add('border-bottom');
      $tdRegion.classList.add('border-bottom');
      $tdHeart.classList.add('border-bottom');
    }

    $tr.append($tdSiteName, $tdOcean, $tdLocation, $tdRegion, $tdHeart);
    $siteTbody.appendChild($tr);
  }
}

// Fill the dive centers table
function renderDiveCenters(diveCentersData: CentersData[]): void {
  if (!$centerTbody) throw new Error('$centerTbody query failed');
  $centerTbody.textContent = '';
  shownCenters = diveCentersData;

  if (diveCentersData.length === 0) {
    showTableMessage(
      $centerTbody,
      4,
      'No dive centers found for this country.',
    );
    return;
  }

  // Access the first 10 or the total dive centers (whichever is lower)
  const lastIndex = diveCentersData.length > 10 ? 10 : diveCentersData.length;
  for (let i = 0; i < lastIndex; i++) {
    const diveCenters: CentersData = {
      name: diveCentersData[i].name,
      location: diveCentersData[i].location,
      type: diveCentersData[i].type,
    };

    // Create the DOM tree to successfully handle and output the object
    const $tr = document.createElement('tr');
    const $tdCenterName = document.createElement('td');
    $tdCenterName.textContent = diveCenters.name;
    $tdCenterName.className = 'center-tbody-data border-left';

    const $tdLocation = document.createElement('td');
    $tdLocation.textContent = diveCenters.location;
    $tdLocation.className = 'center-tbody-data';

    const $tdType = document.createElement('td');
    $tdType.textContent = diveCenters.type;
    $tdType.className = 'center-tbody-data';

    const $tdHeart = renderHeartCell('center', diveCenters, i);
    $tdHeart.className = 'center-tbody-data border-right';

    if (i === lastIndex - 1) {
      $tdCenterName.classList.add('border-bottom');
      $tdLocation.classList.add('border-bottom');
      $tdType.classList.add('border-bottom');
      $tdHeart.classList.add('border-bottom');
    }

    $tr.append($tdCenterName, $tdLocation, $tdType, $tdHeart);
    $centerTbody.appendChild($tr);
  }
}

// Load the weather forecast and show it, or show a message if it fails
async function loadWeather(country: string): Promise<void> {
  if (!$weatherTbody) throw new Error('$weatherTbody query failed');

  try {
    // Turn the country name into coordinates (free, no key needed)
    const { lat, lng } = await getCoordinates(country);

    // Define parameter for Weather fetch request
    const urlWeather = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&daily=temperature_2m_max,temperature_2m_min,uv_index_max,precipitation_sum,wind_speed_10m_max,wind_gusts_10m_max&timezone=auto&forecast_days=16`;

    // Initiate a fetch request and await its response
    const weatherFetch = await fetch(urlWeather);

    // Ensure the response status indicates success
    if (!weatherFetch.ok) {
      // If the status code is not in the successful range, throw an error
      throw new Error(`HTTP error! Status: ${weatherFetch.status}`);
    }

    // Await the parsing of the response body as JSON
    const result = await weatherFetch.json();

    // Access Weather data
    const weatherData = result.daily;
    if (!weatherData || !Array.isArray(weatherData.time)) {
      throw new Error('Weather response had no daily data');
    }

    const date = weatherData.time;
    const minTemp = weatherData.temperature_2m_min;
    const maxTemp = weatherData.temperature_2m_max;
    const uvIndex = weatherData.uv_index_max;
    const precipitation = weatherData.precipitation_sum;
    const windSpeed = weatherData.wind_speed_10m_max;
    const windGusts = weatherData.wind_gusts_10m_max;

    // A newer search has started, so don't show these results
    if (country !== latestCountry) return;
    $weatherTbody.textContent = '';

    const weather: WeatherData = {
      date,
      minTemp,
      maxTemp,
      uvIndex,
      precipitation,
      windSpeed,
      windGusts,
    };
    // Successfully handle and output the object
    // Create the HTML for the weather.date
    for (let i = 0; i < weather.date.length; i++) {
      const $trWeather = document.createElement('tr');
      $trWeather.className = 'tr-weather';
      const $tdDate = document.createElement('td');
      $tdDate.className = 'weather-tbody-data border-left';
      $tdDate.textContent = weather.date[i];

      if (i === weather.date.length - 1) {
        $tdDate.classList.add('border-bottom');
      }

      $trWeather.appendChild($tdDate);
      $weatherTbody.appendChild($trWeather);
    }

    // Query the rows to append data
    const $trWeatherRow = document.querySelectorAll('.tr-weather');
    if (!$trWeatherRow) throw new Error('$trWeatherRow query failed');

    // Create the HTML for the weather.minTemp
    for (let i = 0; i < weather.minTemp.length; i++) {
      const $tdMinTemp = document.createElement('td');
      $tdMinTemp.className = 'weather-tbody-data';
      $tdMinTemp.textContent = weatherValue(weather.minTemp[i]);

      if (i === weather.minTemp.length - 1) {
        $tdMinTemp.classList.add('border-bottom');
      }

      $trWeatherRow[i].appendChild($tdMinTemp);
    }

    // Create the HTML for the weather.maxTemp
    for (let i = 0; i < weather.maxTemp.length; i++) {
      const $tdMaxTemp = document.createElement('td');
      $tdMaxTemp.className = 'weather-tbody-data';
      $tdMaxTemp.textContent = weatherValue(weather.maxTemp[i]);

      if (i === weather.maxTemp.length - 1) {
        $tdMaxTemp.classList.add('border-bottom');
      }

      $trWeatherRow[i].appendChild($tdMaxTemp);
    }

    // Create the HTML for the weather.uvIndex
    for (let i = 0; i < weather.uvIndex.length; i++) {
      const $tdUVindex = document.createElement('td');
      $tdUVindex.className = 'weather-tbody-data';
      $tdUVindex.textContent = weatherValue(weather.uvIndex[i]);

      if (i === weather.uvIndex.length - 1) {
        $tdUVindex.classList.add('border-bottom');
      }

      $trWeatherRow[i].appendChild($tdUVindex);
    }

    // Create the HTML for the weather.precipitation
    for (let i = 0; i < weather.precipitation.length; i++) {
      const $tdPrecipitation = document.createElement('td');
      $tdPrecipitation.className = 'weather-tbody-data';
      $tdPrecipitation.textContent = weatherValue(weather.precipitation[i]);

      if (i === weather.uvIndex.length - 1) {
        $tdPrecipitation.classList.add('border-bottom');
      }

      $trWeatherRow[i].appendChild($tdPrecipitation);
    }

    // Create the HTML for the weather.windSpeed
    for (let i = 0; i < weather.windSpeed.length; i++) {
      const $tdWindSpeed = document.createElement('td');
      $tdWindSpeed.className = 'weather-tbody-data';
      $tdWindSpeed.textContent = weatherValue(weather.windSpeed[i]);

      if (i === weather.uvIndex.length - 1) {
        $tdWindSpeed.classList.add('border-bottom');
      }

      $trWeatherRow[i].appendChild($tdWindSpeed);
    }

    // Create the HTML for the weather.windGusts
    for (let i = 0; i < weather.windGusts.length; i++) {
      const $tdWindGusts = document.createElement('td');
      $tdWindGusts.className = 'weather-tbody-data border-right';
      $tdWindGusts.textContent = weatherValue(weather.windGusts[i]);

      if (i === weather.uvIndex.length - 1) {
        $tdWindGusts.classList.add('border-bottom');
      }

      $trWeatherRow[i].appendChild($tdWindGusts);
    }
  } catch (error) {
    // Log the details for debugging, and tell the user in the table
    console.error(error);
    if (country !== latestCountry) return;
    showTableMessage(
      $weatherTbody,
      7,
      "Weather couldn't be loaded right now. Please try again later.",
    );
  }
}

// Open-Meteo sometimes has no value for a day (often the last one), so
// show "N/A" instead of the word "null"
function weatherValue(value: number | null | undefined): string {
  return value === null || value === undefined ? 'N/A' : String(value);
}

// Some dropdown values are old or short names that the free geocoding
// service doesn't recognise, so search for these names instead
const geocodeNames: Record<string, string> = {
  America: 'United States',
  'Cape Verde': 'Cabo Verde',
  'Czech Republic': 'Czechia',
  'East Timor': 'Timor Leste',
  'France Metropolitan': 'France',
  'Holy See': 'Vatican City',
  Korea: 'South Korea',
  'Libyan Arab Jamahiriya': 'Libya',
  Macedonia: 'North Macedonia',
  Netherlands: 'Amsterdam',
  'Netherlands Antilles': 'Curacao',
  Turkey: 'Ankara',
};

// Use Open-Meteo's free geocoding API to turn a country name into coordinates
async function getCoordinates(
  country: string,
): Promise<{ lat: number; lng: number }> {
  const searchName = geocodeNames[country] ?? country;
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchName)}&count=10&language=en&format=json`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Geocoding HTTP error! Status: ${response.status}`);
  }

  const result = await response.json();
  const places = result.results as
    | { latitude: number; longitude: number; feature_code?: string }[]
    | undefined;
  if (!places || places.length === 0) {
    throw new Error(`No coordinates found for ${country}`);
  }

  // Prefer a result that is a country (feature codes starting with "PCL"),
  // otherwise use the best match (for example a capital city)
  const place =
    places.find((p) => p.feature_code?.startsWith('PCL')) ?? places[0];
  return { lat: place.latitude, lng: place.longitude };
}

// Replace a table body's contents with a single message row
function showTableMessage(
  $tbody: Element,
  colspan: number,
  message: string,
): void {
  $tbody.textContent = '';
  const $row = document.createElement('tr');
  const $cell = document.createElement('td');
  $cell.setAttribute('colspan', String(colspan));
  $cell.className = 'table-placeholder';
  $cell.textContent = message;
  $row.appendChild($cell);
  $tbody.appendChild($row);
}

// Query img and placeholder img to update src
const $imgURL = document.querySelector('#img-url');
const $placeholderImg = document.querySelector('.placeholder-image');

if (!$imgURL) throw new Error('$imgURL query failed.');
if (!$placeholderImg) throw new Error('$placeholderImg query failed.');

// If a photo URL can't be loaded, show the placeholder image instead of a
// broken image icon
const placeholderSrc = 'images/placeholder-image-square.jpg';

function showPlaceholderOnError($img: Element): void {
  $img.addEventListener('error', () => {
    // Only swap once, in case the placeholder itself fails
    if (!$img.getAttribute('src')?.endsWith(placeholderSrc)) {
      $img.setAttribute('src', placeholderSrc);
    }
  });
}

// The photo preview in the dive log form
showPlaceholderOnError($placeholderImg);

// Add an event listener to update Photo URL
$imgURL.addEventListener('input', (event: Event) => {
  const $eventTarget = event.target as HTMLInputElement;

  const $imgSrc = $eventTarget.value;
  $placeholderImg.setAttribute('src', $imgSrc);
});

// Declare the FormElements response data type
interface FormElements extends HTMLFormControlsCollection {
  'dive-number': HTMLInputElement;
  date: HTMLInputElement;
  location: HTMLInputElement;
  'site-name': HTMLInputElement;
  imgURL: HTMLInputElement;
  'time-in': HTMLInputElement;
  'time-out': HTMLInputElement;
  'bottom-time': HTMLInputElement;
  'total-time': HTMLInputElement;
  'total-hours': HTMLInputElement;
  'max-depth': HTMLInputElement;
  visibility: HTMLInputElement;
  'air-in': HTMLInputElement;
  'air-out': HTMLInputElement;
  weights: HTMLInputElement;
  notes: HTMLTextAreaElement;
}

// Declare the DiveLog response data type
interface DiveLog {
  'dive-number': string;
  date: string;
  location: string;
  'site-name': string;
  imgURL: string;
  'time-in': string;
  'time-out': string;
  'bottom-time': string;
  'total-time': string;
  'total-hours': string;
  'max-depth': string;
  visibility: string;
  'air-in': string;
  'air-out': string;
  weights: string;
  notes: string;
  entryId: number;
}

// Query the form to access form.elements
const $diveLogForm = document.querySelector(
  '.dive-log-form',
) as HTMLFormElement;
if (!$diveLogForm) throw new Error('$formElements query failed.');

const $formElements = $diveLogForm.elements as FormElements;

// Query the container to list logs
const $entriesContainer = document.querySelector('#log-list');
if (!$entriesContainer) throw new Error('$entriesContainer query failed.');

// Add an event listener to handle submit
$diveLogForm.addEventListener('submit', (event: Event) => {
  event.preventDefault();

  const log: DiveLog = {
    'dive-number': $formElements['dive-number'].value,
    date: $formElements.date.value,
    location: $formElements.location.value,
    'site-name': $formElements['site-name'].value,
    imgURL: $formElements.imgURL.value,
    'time-in': $formElements['time-in'].value,
    'time-out': $formElements['time-out'].value,
    'bottom-time': $formElements['bottom-time'].value,
    'total-time': $formElements['total-time'].value,
    'total-hours': $formElements['total-hours'].value,
    'max-depth': $formElements['max-depth'].value,
    visibility: $formElements.visibility.value,
    'air-in': $formElements['air-in'].value,
    'air-out': $formElements['air-out'].value,
    weights: $formElements.weights.value,
    notes: $formElements.notes.value,
    entryId: data.nextEntryId,
  };

  // adding a condition to check if it's a new entry or the user is editing an old entry
  if (data.editing === null) {
    const diveLog = renderEntry(log);
    $entriesContainer.prepend(diveLog);

    data.logs.unshift(log);
    data.nextEntryId++;
  } else {
    log.entryId = data.editing.entryId;

    // replacing the old object with the new object in the array
    for (let i = 0; i < data.logs.length; i++) {
      if (log.entryId === data.logs[i].entryId) {
        data.logs.splice(i, 1, log);
      }
    }

    // replacing the old DOM Tree with the updated DOM Tree
    const editedLogEntry = renderEntry(log);

    const $liList = document.querySelectorAll('li');
    if (!$liList) throw new Error('$liList query failed');

    for (let i = 0; i < $liList.length; i++) {
      if ($liList[i].dataset.entryId === String(log.entryId)) {
        $liList[i].replaceWith(editedLogEntry);
      }
    }

    data.editing = null;
  }

  data.nextEntryId++;
  writeData();

  toggleNoLogs();

  $placeholderImg.setAttribute('src', 'images/placeholder-image-square.jpg');
  $diveLogForm.reset();

  // Swap views on form submit
  const $homeView = document.querySelector('.home-view');
  if (!$homeView) throw new Error('$homeView query failed');

  $homeView.classList.add('hidden');
  swapLogView('viewLogView');
});

// Define a function to create a DOM Tree
function renderEntry(log: DiveLog): HTMLElement {
  const $li = document.createElement('li');
  $li.className = 'flex flex-wrap log-item';
  $li.setAttribute('data-entry-id', String(log.entryId));

  const $imgContainer = document.createElement('div');
  $imgContainer.className = 'col-full flex justify';

  const $logImg = document.createElement('img');
  showPlaceholderOnError($logImg);
  $logImg.setAttribute('src', log.imgURL);
  $logImg.setAttribute('alt', 'log-img');
  $logImg.className = 'log-image';

  $imgContainer.appendChild($logImg);

  const $contentContainer = document.createElement('div');
  $contentContainer.className = 'col-full log-content';

  const $diveNumPencilContainer = document.createElement('div');
  $diveNumPencilContainer.className = 'flex num-pen-container';

  const $logDiveNum = document.createElement('p');
  $logDiveNum.className = 'log-data log-dive-number col-90';
  $logDiveNum.textContent = `DIVE NUMBER: ${log['dive-number']}`;

  const $pencilContainer = document.createElement('div');
  $pencilContainer.className = 'flex justify col-10';

  const $pencil = document.createElement('i');
  $pencil.className = 'fa-solid fa-pencil pencil-icon cursor';

  $pencilContainer.appendChild($pencil);
  $diveNumPencilContainer.append($logDiveNum, $pencilContainer);

  const $logDate = document.createElement('p');
  $logDate.className = 'log-data log-date';
  $logDate.textContent = `DATE: ${log.date}`;

  const $logLocation = document.createElement('p');
  $logLocation.className = 'log-data log-location';
  $logLocation.textContent = `LOCATION: ${log.location}`;

  const $logSite = document.createElement('p');
  $logSite.className = 'log-data log-site';
  $logSite.textContent = `DIVE SITE: ${log['site-name']}`;

  const $logContainerWrapper = document.createElement('div');
  $logContainerWrapper.className = 'flex log-container-wrapper';

  const $logTimeContainer = document.createElement('div');
  $logTimeContainer.className = 'col-half log-time-container';

  const $logTimeIn = document.createElement('p');
  $logTimeIn.className = 'log-data log-time-in';
  $logTimeIn.textContent = `TIME IN: ${log['time-in']}`;

  const $logTimeOut = document.createElement('p');
  $logTimeOut.className = 'log-data log-time-out';
  $logTimeOut.textContent = `TIME OUT: ${log['time-out']}`;

  const $logBottomTime = document.createElement('p');
  $logBottomTime.className = 'log-data log-bottom-time';
  $logBottomTime.textContent = `BOTTOM TIME: ${log['bottom-time']}`;

  const $logTotalTime = document.createElement('p');
  $logTotalTime.className = 'log-data log-total-time';
  $logTotalTime.textContent = `TOTAL TIME: ${log['total-time']}`;

  const $logHours = document.createElement('p');
  $logHours.className = 'log-data log-hours';
  $logHours.textContent = `TOTAL DIVE HOURS: ${log['total-hours']}`;

  $logTimeContainer.append(
    $logTimeIn,
    $logTimeOut,
    $logBottomTime,
    $logTotalTime,
    $logHours,
  );

  const $logMiscContainer = document.createElement('div');
  $logMiscContainer.className = 'col-half log-misc-container';

  const $logDepth = document.createElement('p');
  $logDepth.className = 'log-data log-depth';
  $logDepth.textContent = `MAX-DEPTH: ${log['max-depth']}`;

  const $logVisibility = document.createElement('p');
  $logVisibility.className = 'log-data log-visibility';
  $logVisibility.textContent = `VISIBILITY: ${log.visibility}`;

  const $logAirIn = document.createElement('p');
  $logAirIn.className = 'log-data log-air-in';
  $logAirIn.textContent = `AIR IN: ${log['air-in']}`;

  const $logAirOut = document.createElement('p');
  $logAirOut.className = 'log-data log-air-out';
  $logAirOut.textContent = `AIR OUT: ${log['air-out']}`;

  const $logWeights = document.createElement('p');
  $logWeights.className = 'log-data log-weights';
  $logWeights.textContent = `WEIGHTS: ${log.weights}`;

  $logMiscContainer.append(
    $logDepth,
    $logVisibility,
    $logAirIn,
    $logAirOut,
    $logWeights,
  );

  $logContainerWrapper.append($logTimeContainer, $logMiscContainer);

  const $logNotes = document.createElement('p');
  $logNotes.className = 'log-data log-notes';
  $logNotes.textContent = log.notes;

  $contentContainer.append(
    $diveNumPencilContainer,
    $logDate,
    $logLocation,
    $logSite,
    $logContainerWrapper,
    $logNotes,
  );

  $li.append($imgContainer, $contentContainer);

  return $li;
}

// Adding an event listener to update the entries
document.addEventListener('DOMContentLoaded', () => {
  for (let i = 0; i < data.logs.length; i++) {
    const $entry = renderEntry(data.logs[i]);
    $entriesContainer.append($entry);
  }
  // viewSwap(data.view);
  toggleNoLogs();
});

function swapLogView(view: string): void {
  if (view === 'addLogView') {
    $addLogView?.classList.remove('hidden');
    $viewLogView?.classList.add('hidden');
    addSaveBtnToggle('add');
  } else if (view === 'viewLogView') {
    $viewLogView?.classList.remove('hidden');
    $addLogView?.classList.add('hidden');
  }
}

// Define a function to hide no-record message
function toggleNoLogs(): void {
  const $noLogs = document.querySelector('.no-record-container');
  if (!$noLogs) throw new Error('$noEntries query failed.');

  if (data.logs.length !== 0) {
    $noLogs.classList.add('hidden');
  } else {
    $noLogs.classList.remove('hidden');
  }
}

const $newLogBtn = document.querySelector('.new-log-btn');
if (!$newLogBtn) throw new Error('$newBtn query failed.');

$newLogBtn.addEventListener('click', () => {
  $diveLogForm.reset();
  $placeholderImg.setAttribute('src', 'images/placeholder-image-square.jpg');

  swapLogView('addLogView');
  addSaveBtnToggle('add');
});

const $deleteLogBtn = document.querySelector('.delete-log-btn');
if (!$deleteLogBtn) throw new Error('$deleteLogBtn query failed.');

// Adding an event listener to the <ul> -> pencil-icon with event delegation
$entriesContainer.addEventListener('click', (event: Event) => {
  const $eventTarget = event.target as HTMLElement;

  if (!$eventTarget.classList.contains('pencil-icon')) {
    return;
  }

  swapLogView('addLogView');

  const $listItem = $eventTarget.closest('li');
  const $itemID = Number($listItem?.dataset.entryId);

  for (let i = 0; i < data.logs.length; i++) {
    if (data.logs[i].entryId === $itemID) {
      data.editing = data.logs[i];
    }
  }

  if (data.editing) {
    $formElements['dive-number'].value = data.editing['dive-number'];
    $formElements.date.value = data.editing.date;
    $formElements.location.value = data.editing.location;
    $formElements['site-name'].value = data.editing['site-name'];
    $formElements.imgURL.value = data.editing.imgURL;
    $formElements['time-in'].value = data.editing['time-in'];
    $formElements['time-out'].value = data.editing['time-out'];
    $formElements['bottom-time'].value = data.editing['bottom-time'];
    $formElements['total-time'].value = data.editing['total-time'];
    $formElements['total-hours'].value = data.editing['total-hours'];
    $formElements['max-depth'].value = data.editing['max-depth'];
    $formElements['air-in'].value = data.editing['air-in'];
    $formElements['air-out'].value = data.editing['air-out'];
    $formElements.visibility.value = data.editing.visibility;
    $formElements.weights.value = data.editing.weights;
    $formElements.notes.value = data.editing.notes;

    $placeholderImg.setAttribute('src', data.editing.imgURL);

    addSaveBtnToggle('save');

    $deleteLogBtn.classList.remove('hidden');

    const $logBtnContainer = document.querySelector('.log-btn-container');
    if (!$logBtnContainer) throw new Error('$logBtnContainer query failed.');
    $logBtnContainer.classList.replace('justify', 'btn-space');
  }
});

function addSaveBtnToggle(btnValue: string): void {
  const $saveLogBtn = document.querySelector('.add-log-btn');
  if (!$saveLogBtn) throw new Error('$saveLogBtn query failed.');
  if (btnValue === 'add') {
    $saveLogBtn.setAttribute('value', 'Add');
  } else if (btnValue === 'save') {
    $saveLogBtn.setAttribute('value', 'Save');
  }
}

$deleteLogBtn.addEventListener('click', () => {
  if (data.editing) {
    const $li = document.querySelectorAll('li');
    for (let i = 0; i < $li.length; i++) {
      if ($li[i].dataset.entryId === String(data.editing.entryId)) {
        $li[i].remove();
      }
    }
    for (let i = 0; i < data.logs.length; i++) {
      if (data.logs[i].entryId === data.editing.entryId) {
        data.logs.splice(i, 1);
      }
    }
  }

  writeData();

  toggleNoLogs();

  swapLogView('viewLogView');
});

// ---------- Favorites ----------

// A saved favorite keeps the whole row, so the Favorites page can show it
// without calling the APIs again
type Favorite =
  | { kind: 'site'; item: SiteData }
  | { kind: 'center'; item: CentersData };

// The rows currently shown in the Explore tables, so a heart button can
// find the data for its row
let shownSites: SiteData[] = [];
let shownCenters: CentersData[] = [];

// Two favorites are the same if they have the same kind, name and location
function favoriteId(
  kind: string,
  item: { name: string; location: string },
): string {
  return `${kind}|${item.name}|${item.location}`;
}

function isFavorite(
  kind: string,
  item: { name: string; location: string },
): boolean {
  const id = favoriteId(kind, item);
  for (let i = 0; i < data.favorites.length; i++) {
    if (favoriteId(data.favorites[i].kind, data.favorites[i].item) === id) {
      return true;
    }
  }
  return false;
}

// Save the item if it isn't a favorite yet, otherwise remove it
function toggleFavorite(favorite: Favorite): void {
  const id = favoriteId(favorite.kind, favorite.item);
  const index = data.favorites.findIndex(
    (saved) => favoriteId(saved.kind, saved.item) === id,
  );
  if (index === -1) {
    data.favorites.push(favorite);
  } else {
    data.favorites.splice(index, 1);
  }
  writeData();
  updateHeartButtons();
  renderFavorites();
}

// Show a filled heart for favorites and an outline heart for the rest
function setHeartButton(
  $button: HTMLElement,
  saved: boolean,
  name: string,
): void {
  const $icon = $button.querySelector('i');
  if ($icon) {
    $icon.className = saved ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
  }
  $button.classList.toggle('fav-btn-saved', saved);
  $button.setAttribute('aria-pressed', String(saved));
  $button.setAttribute(
    'aria-label',
    saved ? `Remove ${name} from favorites` : `Save ${name} to favorites`,
  );
}

// Create the table cell with the heart button for one row
function renderHeartCell(
  kind: 'site' | 'center',
  item: SiteData | CentersData,
  index: number,
): HTMLTableCellElement {
  const $td = document.createElement('td');
  const $button = document.createElement('button');
  $button.type = 'button';
  $button.className = 'fav-btn cursor';
  $button.dataset.kind = kind;
  $button.dataset.index = String(index);
  $button.appendChild(document.createElement('i'));
  setHeartButton($button, isFavorite(kind, item), item.name);
  $td.appendChild($button);
  return $td;
}

// Refresh every heart in the Explore tables (for example after a favorite
// was removed on the Favorites page)
function updateHeartButtons(): void {
  const $buttons = document.querySelectorAll('.cards .fav-btn');
  for (let i = 0; i < $buttons.length; i++) {
    const $button = $buttons[i] as HTMLElement;
    const index = Number($button.dataset.index);
    const item =
      $button.dataset.kind === 'site' ? shownSites[index] : shownCenters[index];
    if (item) {
      setHeartButton(
        $button,
        isFavorite($button.dataset.kind ?? '', item),
        item.name,
      );
    }
  }
}

// Heart buttons in the Explore tables (one listener per table body)
$siteTbody.addEventListener('click', (event: Event) => {
  const $button = (event.target as HTMLElement).closest('.fav-btn');
  if (!$button) return;
  const site = shownSites[Number(($button as HTMLElement).dataset.index)];
  if (site) toggleFavorite({ kind: 'site', item: site });
});

$centerTbody.addEventListener('click', (event: Event) => {
  const $button = (event.target as HTMLElement).closest('.fav-btn');
  if (!$button) return;
  const center = shownCenters[Number(($button as HTMLElement).dataset.index)];
  if (center) toggleFavorite({ kind: 'center', item: center });
});

// Fill the Favorites page, or show "No favorites yet." if it's empty
const $favoritesList = document.querySelector('#favorites-list');
const $noFavorites = document.querySelector('.no-favorites');
if (!$favoritesList) throw new Error('$favoritesList query failed.');
if (!$noFavorites) throw new Error('$noFavorites query failed.');

function renderFavorites(): void {
  if (!$favoritesList || !$noFavorites) return;
  $favoritesList.textContent = '';

  if (data.favorites.length === 0) {
    $noFavorites.classList.remove('hidden');
    return;
  }
  $noFavorites.classList.add('hidden');

  for (let i = 0; i < data.favorites.length; i++) {
    const favorite = data.favorites[i];

    const $li = document.createElement('li');
    $li.className = 'flex favorite-item';

    const $content = document.createElement('div');
    $content.className = 'favorite-content';

    const $kind = document.createElement('p');
    $kind.className = 'favorite-kind';
    $kind.textContent = favorite.kind === 'site' ? 'Dive Site' : 'Dive Center';

    const $name = document.createElement('p');
    $name.className = 'favorite-name';
    $name.textContent = favorite.item.name;

    const $details = document.createElement('p');
    $details.className = 'favorite-details';
    if (favorite.kind === 'site') {
      $details.textContent = `${favorite.item.location} (${favorite.item.ocean})`;
    } else {
      $details.textContent = `${favorite.item.location} (${favorite.item.type})`;
    }

    $content.append($kind, $name, $details);

    // A filled heart that removes this favorite when clicked
    const $remove = document.createElement('button');
    $remove.type = 'button';
    $remove.className = 'fav-btn fav-btn-saved cursor';
    $remove.appendChild(document.createElement('i'));
    setHeartButton($remove, true, favorite.item.name);
    $remove.addEventListener('click', () => toggleFavorite(favorite));

    $li.append($content, $remove);
    $favoritesList.appendChild($li);
  }
}
