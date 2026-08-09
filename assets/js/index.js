"use strict";
const todayInSpace = document.querySelector("#today-in-space");
const launches = document.querySelector("#launches");
const planets = document.querySelector("#planets");
const todayInSpaceBtn = document.querySelector("#today-in-space-btn");
const launchesBtn = document.querySelector("#launches-btn");
const planetsBtn = document.querySelector("#planets-btn");
const sidebarToggle = document.querySelector("#sidebar-toggle");
const sidebar = document.querySelector("#sidebar");
const apodImage = document.querySelector("#apod-image");
const loadDateBtn = document.querySelector("#load-date-btn");
const launchesTitle = document.querySelector("#launchesTitle");
const statusAbbrev = document.querySelector("#statusAbbrev");
const launchCompany = document.querySelector("#launchCompany");
const launchShortName = document.querySelector("#launchShortName");
const launchDate = document.querySelector("#launchDate");
const launchTime = document.querySelector("#launchTime");
const launchLocation = document.querySelector("#launchLocation");
const launchCountry = document.querySelector("#launchCountry");
const launchDiscription = document.querySelector("#launchDiscription");
const launchImg = document.querySelector("#launchImg");
const launchesGrid = document.querySelector("#launches-grid");
const planetsGrid = document.querySelector("#planets-grid");
const planetDetailImage = document.querySelector("#planet-detail-image");
const planetDetailName = document.querySelector("#planet-detail-name");
const planetDetailDescription = document.querySelector(
  "#planet-detail-description",
);
const planetDistance = document.querySelector("#planet-distance");
const planetRadius = document.querySelector("#planet-radius");
const planetMass = document.querySelector("#planet-mass");
const planetDensity = document.querySelector("#planet-density");
const planetOrbitalPeriod = document.querySelector("#planet-orbital-period");
const planetRotation = document.querySelector("#planet-rotation");
const planetMoons = document.querySelector("#planet-moons");
const planetGravity = document.querySelector("#planet-gravity");
const planetDiscoverer = document.querySelector("#planet-discoverer");
const planetDiscoveryDate = document.querySelector("#planet-discovery-date");
const planetBodyType = document.querySelector("#planet-body-type");
const planetVolume = document.querySelector("#planet-volume");
const planetMassQuick = document.querySelector("#planetMassQuick");
const planetGravityQuick = document.querySelector("#planetGravityQuick");
const planetDensityQuick = document.querySelector("#planetDensityQuick");
const planetAxialTiltQuick = document.querySelector("#planetAxialTiltQuick");
const planetPerihelion = document.querySelector("#planet-perihelion");
const planetAphelion = document.querySelector("#planet-aphelion");
const planetEccentricity = document.querySelector("#planet-eccentricity");
const planetInclination = document.querySelector("#planet-inclination");
const planetAxialTilt = document.querySelector("#planet-axial-tilt");
const planetTemp = document.querySelector("#planet-temp");
const planetEscape = document.querySelector("#planet-escape");
const planetComparisonTbody = document.querySelector(
  "#planet-comparison-tbody",
);

const today = new Date().toISOString().split("T")[0];

todayInSpaceBtn.addEventListener("click", function () {
  todayInSpaceBtn.classList.add("bg-blue-500/10", "text-blue-400");
  todayInSpaceBtn.classList.remove("text-slate-300", "hover:bg-slate-800");
  launchesBtn.classList.remove("bg-blue-500/10", "text-blue-400");
  launchesBtn.classList.add("text-slate-300", "hover:bg-slate-800");
  planetsBtn.classList.remove("bg-blue-500/10", "text-blue-400");
  planetsBtn.classList.add("text-slate-300", "hover:bg-slate-800");

  todayInSpace.classList.remove("hidden");
  launches.classList.add("hidden");
  planets.classList.add("hidden");
});
launchesBtn.addEventListener("click", function () {
  launchesBtn.classList.add("bg-blue-500/10", "text-blue-400");
  launchesBtn.classList.remove("text-slate-300", "hover:bg-slate-800");
  todayInSpaceBtn.classList.remove("bg-blue-500/10", "text-blue-400");
  todayInSpaceBtn.classList.add("text-slate-300", "hover:bg-slate-800");
  planetsBtn.classList.remove("bg-blue-500/10", "text-blue-400");
  planetsBtn.classList.add("text-slate-300", "hover:bg-slate-800");

  todayInSpace.classList.add("hidden");
  launches.classList.remove("hidden");
  planets.classList.add("hidden");
});
planetsBtn.addEventListener("click", function () {
  planetsBtn.classList.add("bg-blue-500/10", "text-blue-400");
  planetsBtn.classList.remove("text-slate-300", "hover:bg-slate-800");
  launchesBtn.classList.remove("bg-blue-500/10", "text-blue-400");
  launchesBtn.classList.add("text-slate-300", "hover:bg-slate-800");
  todayInSpaceBtn.classList.remove("bg-blue-500/10", "text-blue-400");
  todayInSpaceBtn.classList.add("text-slate-300", "hover:bg-slate-800");

  todayInSpace.classList.add("hidden");
  launches.classList.add("hidden");
  planets.classList.remove("hidden");
});

sidebarToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  sidebar.classList.toggle("sidebar-open");
});

document.addEventListener("click", function (e) {
  if (
    sidebar.classList.contains("sidebar-open") &&
    !sidebar.contains(e.target)
  ) {
    sidebar.classList.remove("sidebar-open");
  }
});

async function getSpaceApi(choseDateVaue = today) {
  try {
    let res = await fetch(
      `https://api.nasa.gov/planetary/apod?api_key=gTrdb5JeH2N2ISU7NN5vRuz4xRIRZtPf2gfEPlyf&date=${choseDateVaue}`,
    );
    let final = await res.json();
    console.log(final);

    displaySpace(final);
  } catch (error) {
    todayInSpace.innerHTML = `<p class="Centre">${error}</p>`;
  }
}

async function getLaunchesApi() {
  try {
    let res = await fetch(
      `https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10`,
    );
    let final = await res.json();
    console.log(final);

    displayLaunches(final.results);
  } catch (error) {
    launches.innerHTML = `<p class="Centre">${error}</p>`;
  }
}

async function getPlanetsApi() {
  try {
    let res = await fetch(
      "https://solar-system-opendata-proxy.vercel.app/api/planets",
    );
    let final = await res.json();
    console.log(final);

    displayPlanets(final.bodies);
    displayPlanetComparison(final.bodies);
  } catch (error) {
    planets.innerHTML = `<p class="Centre">${error}</p>`;
  }
}

function displaySpace(spaceList) {
  let box = `
    <div class="max-w-7xl mx-auto">
          <div
            class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6"
          >
            <div>
              <h2 class="text-xl md:text-2xl font-space font-bold mb-1">
                Today in Space
              </h2>
              <p id="apod-date" class="text-slate-400 text-xs md:text-sm">
                Astronomy Picture of the Day - ${spaceList.date}
              </p>
            </div>
            <div class="flex items-center space-x-2 md:space-x-3">
              <label for="apod-date-input" class="date-input-wrapper">
                <input
                  type="date"
                  id="apod-date-input"
                  class="custom-date-input"
                  value="${spaceList.date}"
                  max="${today}"
                  min="1995-06-16"
                />
                <span id="spanDate" class="text-sm">${spaceList.date}</span>
              </label>
              <button
                id="load-date-btn"
                class="px-3 md:px-4 py-2 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold text-sm flex items-center space-x-1 md:space-x-2"
              >
                <i class="fas fa-search"></i>
                <span class="hidden sm:inline">Load</span>
              </button>
              <button
                id="today-apod-btn"
                class="px-3 md:px-4 py-2 bg-slate-800 border border-slate-700 rounded-xl hover:bg-slate-700 transition-colors font-semibold text-sm"
              >
                Today
              </button>
            </div>
          </div>
          <div class="grid grid-cols-1 xl:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
            <div class="xl:col-span-2">
              <div
                id="apod-image-container"
                class="relative rounded-2xl overflow-hidden group h-[300px] md:h-[400px] lg:h-[600px] bg-slate-800/50 flex items-center justify-center"
              >
                <div id="apod-loading" class="text-center hidden">
                  <i
                    class="fas fa-spinner fa-spin text-4xl text-blue-400 mb-4"
                  ></i>
                  <p class="text-slate-400">Loading today's image...</p>
                </div>
                <!-- Using a placeholder image or one from assets if available. Using a reliable external placeholder for now or a relative path if we knew one. Sticking to a colored placeholder div if no image, but let's try a realistic placeholder or just the rocket icon style used elsewhere if we want to be safe. But user wants design. I'll use a relative path assuming assets exist or a generic space placeholder. -->
                <img
                  id="apod-image"
                  class="w-full h-full object-cover"
                  src="${spaceList.hdurl}"
                  alt="Astronomy Picture of the Day"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <div class="absolute bottom-6 left-6 right-6">
                    <button
                      id="fullResolution"
                      class="w-full py-3 bg-white/10 backdrop-blur-md rounded-lg font-semibold hover:bg-white/20 transition-colors"
                    >
                      <i class="fas fa-expand mr-2"></i>View Full Resolution
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div class="space-y-4 md:space-y-6">
              <div
                class="bg-slate-800/50 border border-slate-700 rounded-xl md:rounded-2xl p-4 md:p-6"
              >
                <h3
                  id="apod-title"
                  class="text-lg md:text-2xl font-semibold mb-3 md:mb-4"
                >
                  ${spaceList.title}
                </h3>
                <div
                  class="flex items-center space-x-4 mb-4 text-sm text-slate-400"
                >
                  <span id="apod-date-detail"
                    ><i class="far fa-calendar mr-2"></i>${spaceList.date}</span
                  >
                </div>
                <p
                  id="apod-explanation"
                  class="text-slate-300 leading-relaxed mb-4"
                >
                  ${spaceList.explanation}
                </p>
                <div
                  id="apod-copyright"
                  class="text-xs text-slate-400 italic mb-4"
                >
                  &copy; ${spaceList.copyright}
                </div>
              </div>
              <div
                class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6"
              >
                <h4 class="font-semibold mb-3 flex items-center">
                  <i class="fas fa-info-circle text-blue-400 mr-2"></i>
                  Image Details
                </h4>
                <div class="space-y-3 text-sm">
                  <div class="flex justify-between">
                    <span class="text-slate-400">Date</span>
                    <span id="apod-date-info" class="font-medium"
                      >${spaceList.date}</span
                    >
                  </div>
                  <div class="flex justify-between">
                    <span class="text-slate-400">Media Type</span>
                    <span id="apod-media-type" class="font-medium">${spaceList.media_type}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-slate-400">Source</span>
                    <span class="font-medium">NASA APOD</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    `;
  todayInSpace.innerHTML = box;

  const fullResBtn = document.getElementById("fullResolution");
  const loadDateBtn = document.querySelector("#load-date-btn");
  const apodDateInput = document.querySelector("#apod-date-input");
  const spanDate = document.querySelector("#spanDate");

  const todayApodBtn = document.getElementById("today-apod-btn");

  fullResBtn.addEventListener("click", function () {
    window.open(spaceList.hdurl, "_blank");
  });

  loadDateBtn.addEventListener("click", function () {
    const selectedDate = apodDateInput.value;
    if (selectedDate) {
      getSpaceApi(selectedDate);
    }
  });

  apodDateInput.addEventListener("input", function () {
    spanDate.innerHTML = this.value;
  });

  todayApodBtn.addEventListener("click", function () {
    getSpaceApi();
  });
}

function displayLaunches(LaunchesList) {
  launchesTitle.innerText = LaunchesList[0].name;
  statusAbbrev.innerText = LaunchesList[0].status.abbrev;
  launchCompany.innerText = LaunchesList[0].launch_service_provider.name;
  launchShortName.innerText = LaunchesList[0].rocket.configuration.name;
  launchDate.innerText = new Date(LaunchesList[0].net).toLocaleDateString(
    "en-US",
    {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    },
  );

  launchTime.innerText = new Date(LaunchesList[0].net).toLocaleTimeString(
    "en-US",
    {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "UTC",
      timeZoneName: "short",
    },
  );
  launchLocation.innerText = LaunchesList[0].pad.location.name;
  launchCountry.innerText = LaunchesList[0].pad.country.name;
  launchDiscription.innerText = LaunchesList[0].mission.description;
  launchImg.src =
    LaunchesList[0]?.image?.image_url ||
    "./assets/images/launch-placeholder.png";
  launchImg.onerror = () => {
    launchImg.src = "./assets/images/launch-placeholder.png";
  };
  let box = "";

  for (let i = 1; i < LaunchesList.length; i++) {
    box += `
      <div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
              <div
                class="relative h-48 bg-slate-900/50 flex items-center justify-center"
              >
<img src="${LaunchesList[i].image?.image_url || "./assets/images/launch-placeholder.png"}" 
     alt="${LaunchesList[i].name || "Launch"}" 
     class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
     onerror="this.onerror=null; this.src='./assets/images/launch-placeholder.png';">                <i class="hidden fas fa-space-shuttle text-5xl text-slate-700"></i>
                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                  >
                    ${LaunchesList[i].status.abbrev}
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                    ${LaunchesList[i].name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${LaunchesList[i].launch_service_provider.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${new Date(
                      LaunchesList[i].net,
                    ).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${new Date(
                      LaunchesList[i].net,
                    ).toLocaleTimeString("en-US", {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: true,
                      timeZone: "UTC",
                      timeZoneName: "short",
                    })}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${LaunchesList[i].rocket.configuration.name}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${LaunchesList[i].pad.location.name}</span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>
    `;
    launchesGrid.innerHTML = box;
  }
}

function displayPlanets(PlanetsList) {
  let planetColors = {
    Mercury: ["#eab308", "#eab30880"],
    Venus: ["#f97316", "#f9731680"],
    Earth: ["#3b82f6", "#3b82f680"],
    Mars: ["#ef4444", "#ef444480"],
    Jupiter: ["#fb923c", "#fb923c80"],
    Saturn: ["#facc15", "#facc1580"],
    Uranus: ["#06b6d4", "#06b6d480"],
    Neptune: ["#2563eb", "#2563eb80"],
  };

  let box = "";
  for (let i = 0; i < PlanetsList.length; i++) {
    let colors = planetColors[PlanetsList[i].englishName] || [
      "#eab308",
      "#eab30880",
      "#334155",
    ];

    box += `
            <div
              id="${PlanetsList[i].englishName}"
              class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
              data-planet-id=""
              style="--planet-color: ${colors[0]} "
              onmouseover="this.style.borderColor = '${colors[1]}'"
              onmouseout="this.style.borderColor = '#334155'"
            >
              <div class="relative mb-3 h-24 flex items-center justify-center">
                <img
                  class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                  src="${PlanetsList[i].image}"
                  alt="${PlanetsList[i].englishName}"
                />
              </div>
              <h4 class="font-semibold text-center text-sm">${PlanetsList[i].englishName}</h4>
              <p class="text-xs text-slate-400 text-center">${(PlanetsList[i].semimajorAxis / 149597870.7).toFixed(2)} AU</p>
            </div>
    `;
    planetsGrid.innerHTML = box;

    PlanetsList.forEach((planet) => {
      const planetElement = document.getElementById(planet.englishName);
      if (planetElement) {
        planetElement.addEventListener("click", function () {
          planetDetail(planet);
        });
      }
    });
  }
}

function planetDetail(planet) {
  console.log(planet);
  planetDetailImage.src = planet.image;
  planetDetailName.innerText = planet.englishName;
  planetDetailDescription.innerText = planet.description;
  planetDistance.innerText = `${(planet.semimajorAxis / 1000000).toFixed(1)}M km`;
  planetRadius.innerText = `${Math.round(planet.meanRadius).toLocaleString()} km`;
  planetMass.innerHTML = `${planet.mass.massValue.toFixed(2)} × 10<sup>${planet.mass.massExponent}</sup> kg`;
  planetDensity.innerHTML = `${planet.density.toFixed(2)} g/cm<sup>3</sup>`;
  planetOrbitalPeriod.innerText = `${planet.sideralOrbit.toFixed(2)} days`;
  planetRotation.innerText = `${Math.round(planet.sideralRotation)} hours`;
  planetMoons.innerHTML = planet.moons ? planet.moons.length : `0`;
  planetGravity.innerHTML = `${planet.gravity.toFixed(2)} m/s<sup>2</sup>`;
  planetDiscoverer.innerHTML = planet.discoveredBy
    ? planet.discoveredBy
    : "Known since antiquity";
  planetDiscoveryDate.innerHTML = planet.discoveryDate
    ? planet.discoveryDate
    : "Ancient times";
  planetBodyType.innerHTML = planet.bodyType;
  planetVolume.innerHTML = planet.vol.volValue
    ? `${planet.vol.volValue} × 10<sup>${planet.vol.volExponent}</sup> km<sup>3</sup>`
    : "N/A";
  planetMassQuick.innerHTML = `Mass: ${planet.mass.massValue.toFixed(2)} × 10<sup>${planet.mass.massExponent}</sup> kg`;
  planetGravityQuick.innerHTML = `Surface gravity: ${planet.gravity.toFixed(2)} m/s<sup>2</sup>`;
  planetDensityQuick.innerHTML = `Density: ${planet.density.toFixed(2)} g/cm<sup>3</sup>`;
  planetAxialTiltQuick.innerHTML = `Axial tilt: ${planet.axialTilt}<sup>°</sup>`;
  planetPerihelion.innerHTML = `${(planet.perihelion / 1000000).toFixed(1)}M km`;
  planetAphelion.innerHTML = `${(planet.aphelion / 1000000).toFixed(1)}M km`;
  planetEccentricity.innerHTML = planet.eccentricity;
  planetInclination.innerHTML = planet.inclination ? planet.inclination : "N/A";
  planetAxialTilt.innerHTML = `${planet.axialTilt.toFixed(2)}<sup>°</sup>`;
  planetTemp.innerHTML = `${planet.avgTemp}<sup>°</sup>C`;
  planetEscape.innerHTML = `${(planet.escape / 1000).toFixed(2)} km/s`;
}

function displayPlanetComparison(planet) {
  let planetColor = {
    Mercury: ["#eab308"],
    Venus: ["#f97316"],
    Earth: ["#3b82f6"],
    Mars: ["#ef4444"],
    Jupiter: ["#fb923c"],
    Saturn: ["#facc15"],
    Uranus: ["#06b6d4"],
    Neptune: ["#2563eb"],
  };

  let planetClasses = {
    Mercury: ["bg-orange-500/50 text-orange-200"],
    Venus: ["bg-orange-500/50 text-orange-200"],
    Earth: ["bg-blue-500/50 text-blue-200"],
    Mars: ["bg-red-500/50 text-red-200"],
    Jupiter: ["bg-purple-500/50 text-purple-200"],
    Saturn: ["bg-yellow-500/50 text-yellow-200"],
    Uranus: ["bg-cyan-500/50 text-cyan-200"],
    Neptune: ["bg-blue-500/50 text-blue-200"],
  };

  let planetTypeStyle = {
    "Ice Giant": ["#3b82f680", "#60a5fa"],
    Terrestrial: ["#f9731680", "#fb923c"],
    "Gas Giant": ["#a855f780", "#c084fc"],
  };

  let box = "";
  for (let i = 0; i < planet.length; i++) {
    let colors = planetColor[planet[i].englishName] || ["#eab308"];
    let ClassColors = planetClasses[planet[i].englishName];
    let typeStyle = planetTypeStyle[planet[i].type];

    box += `
        <tr class="hover:bg-slate-800/30 transition-colors">
          <td
            class="px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-slate-800 z-10"
          >
            <div class="flex items-center space-x-2 md:space-x-3">
              <div
                class="w-6 h-6 md:w-8 md:h-8 rounded-full flex-shrink-0"
                style="background-color: ${colors[0]}"
              ></div>
              <span
                class="font-semibold text-sm md:text-base whitespace-nowrap"
                >${planet[i].englishName}</span
              >
            </div>
          </td>
          <td
            class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
          >
            ${(planet[i].semimajorAxis / 149597870.7).toFixed(2)}
          </td>
          <td
            class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
          >
            ${Math.round(planet[i].meanRadius * 2).toLocaleString()}
          </td>
          <td
            class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
          >
            ${((planet[i].mass.massValue * Math.pow(10, planet[i].mass.massExponent)) / (5.97237 * Math.pow(10, 24))).toFixed(3)}
          </td>
          <td
            class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
          >
            ${
              planet[i].sideralOrbit / 365.25 >= 1
                ? (planet[i].sideralOrbit / 365.25).toFixed(1) + " years"
                : planet[i].sideralOrbit.toFixed(0) + " days"
            }          
          </td>
          <td
            class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
          >
            ${planet[i].moons ? planet[i].moons.length : `0`}
          </td>
          <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
            <span
              class="px-2 py-1 rounded text-xs ${ClassColors[0]}"
              style="background-color: ${typeStyle[0]}; color: ${typeStyle[1]}"
              >${planet[i].type}</span
            >
          </td>
        </tr>
    `;
    planetComparisonTbody.innerHTML = box;
  }
}

async function fire() {
  await getSpaceApi();
  await getLaunchesApi();
  await getPlanetsApi();
}
fire();
