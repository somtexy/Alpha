// ======================================
// CREATE TRADING CHART
// ======================================

const chartContainer = document.getElementById("heroChart");

const heroChart = LightweightCharts.createChart(chartContainer, {

    width: chartContainer.clientWidth,

    height: 360,

    layout: {

        background: {
            color: "#111111"
        },

        textColor: "#9CA3AF"

    },

    grid: {

        vertLines: {
            color: "rgba(255,255,255,.04)"
        },

        horzLines: {
            color: "rgba(255,255,255,.04)"
        }

    },

    rightPriceScale: {

        visible: false

    },

    leftPriceScale: {

        visible: false

    },

    timeScale: {

        borderVisible: false,

        timeVisible: false,

        secondsVisible: false

    },

    crosshair: {

        mode: LightweightCharts.CrosshairMode.Normal

    },

    handleScroll: false,

    handleScale: false

});

const lineSeries = heroChart.addLineSeries({

    color: "#E63946",

    lineWidth: 2,

    priceLineVisible: false,

    lastValueVisible: false,

    crosshairMarkerVisible: true

});

window.addEventListener("resize", () => {

    heroChart.applyOptions({

        width: chartContainer.clientWidth

    });

});