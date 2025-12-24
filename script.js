const recommendations = [
    {
      id: "btc",
      asset: "BTC/USDT",
      timeframe: "إطار 4 ساعات",
      conviction: "ثقة متوسطة - مدعومة بزخم قوي",
      direction: "شراء بعد إعادة اختبار",
      entry: 62350,
      stop: 61240,
      targets: [63500, 64800],
      riskReward: 2.6,
      riskSize: "1.5% من رأس المال",
      riskNote: "موزعة على دخول واحد مع نقل الوقف لنقطة التعادل بعد الهدف الأول.",
      keyLevels: [
        { label: "دعم حرج", value: 61240 },
        { label: "منطقة تحفيز شراء", value: 62350 },
        { label: "هدف أول", value: 63500 },
        { label: "هدف ثاني", value: 64800 },
      ],
      reasons: [
        "اختراق قمة سابقة وتحولها إلى دعم محتمل مع سيولة مرتفعة.",
        "تقاطع إيجابي لمتوسط 21 فترة مع 50 فترة يدعم استمرار الزخم.",
        "تراجع في أحجام البيع مقابل تزايد الطلب على حواف منطقة 62.3 ألف.",
        "مؤشر القوة النسبية يحافظ على مناطق فوق 55 مما يعكس زخمًا صاعدًا صحيًا.",
      ],
      mainScenario: {
        title: "استمرار الزخم الصاعد نحو 64.8 ألف",
        body: "الثبات فوق 62.3 ألف يفتح المجال لتمديد الحركة نحو 64.8 ألف مع احتمالية جني أرباح مرحلية عند 63.5 ألف.",
        steps: [
          "متابعة شمعة تأكيد فوق خط الاتجاه القصير.",
          "الإبقاء على نصف الحجم حتى الهدف الأول، ثم نقل وقف الخسارة لنقطة الدخول.",
          "تمديد جزء من الصفقة إلى الهدف الثاني مع مراقبة أحجام التداول.",
        ],
      },
      altScenario: {
        title: "عودة السعر للنطاق الجانبي",
        body: "كسر واضح لــ 61.2 ألف يعني فشل الاختراق الأخير والعودة لمنطقة تذبذب أوسع بين 58.5 و 60.8 ألف.",
        steps: [
          "إغلاق الصفقة فورًا عند تفعيل وقف الخسارة.",
          "الانتظار لإشارة إعادة تجميع أو كسر صريح لخط الاتجاه الهابط قبل أي دخول جديد.",
          "استخدام حجم مخاطر أصغر في المحاولة التالية لتعويض الخسارة السابقة.",
        ],
      },
      priceSeries: [
        61820, 61950, 62010, 61880, 62150, 62240, 62420, 62310, 62580, 62640, 62490,
        62690, 62840, 62710, 62980, 63100, 63040, 63220, 63380, 63290,
      ],
      projectionMain: [63380, 63500, 63920, 64800],
      projectionAlt: [63290, 62700, 62100, 61240],
    },
    {
      id: "eth",
      asset: "ETH/USDT",
      timeframe: "إطار ساعة",
      conviction: "ثقة مرتفعة - ارتداد من دعم أسبوعي",
      direction: "شراء تدرجي",
      entry: 2980,
      stop: 2905,
      targets: [3080, 3150],
      riskReward: 2.3,
      riskSize: "1% على دفعتين",
      riskNote: "يتم تفعيل نصف الدخول عند 2980 والنصف الثاني بعد إغلاق فوق 3005.",
      keyLevels: [
        { label: "دعم أسبوعي", value: 2905 },
        { label: "منطقة دخول", value: 2980 },
        { label: "تأكيد اختراق", value: 3005 },
        { label: "هدف", value: 3150 },
      ],
      reasons: [
        "ارتداد حاد من دعم أسبوعي مع شمعة ابتلاعية صاعدة.",
        "تقلص في التذبذب (Bollinger squeeze) يسبق عادة حركة اتجاهية.",
        "زيادة واضحة في أحجام الشراء مع كل لمس للمتوسط 50.",
        "تمركز سيولة بيع فوق 3100 قد يدفع لاختراق سريع عند تجاوزه.",
      ],
      mainScenario: {
        title: "عودة السعر لمنطقة 3150",
        body: "اختراق 3005 بإغلاق واضح قد يدفع بالسعر لملء فجوة السيولة عند 3080 ثم 3150.",
        steps: [
          "تفعيل نصف الدخول بمجرد لمس 2980 مع وقف عند 2905.",
          "زيادة نصف الحجم بعد إغلاق ساعة فوق 3005.",
          "تتبع الوقف أسفل قاع آخر شمعة ساعة بعد الهدف الأول.",
        ],
      },
      altScenario: {
        title: "استمرار الضعف وكسر الدعم",
        body: "كسر 2905 وإغلاق ساعة دونه يعني الدخول في قناة هابطة جديدة حتى 2820.",
        steps: [
          "إغلاق كل المراكز فورًا عند الكسر.",
          "الترقب لشمعة إعادة اختبار فاشلة لخط الاتجاه الهابط لتفعيل بيع قصير بحجم أصغر.",
          "استخدام هدف محافظ عند 2850 مع وقف فوق 2925.",
        ],
      },
      priceSeries: [
        2955, 2962, 2950, 2948, 2975, 2988, 2979, 2992, 3001, 2994, 3005, 3012, 3008,
        3018, 3024, 3010, 3028, 3036, 3030, 3042,
      ],
      projectionMain: [3042, 3065, 3080, 3150],
      projectionAlt: [3030, 2985, 2930, 2820],
    },
  ];
  
  let selectedRecommendation = recommendations[0];
  let chartInstance;
  
  const formatNumber = (value) =>
    new Intl.NumberFormat("ar-EG", {
      maximumFractionDigits: 0,
    }).format(value);
  
  const renderSummary = () => {
    const recommendation = selectedRecommendation;
    document.getElementById("asset").textContent = recommendation.asset;
    document.getElementById("timeframe").textContent = recommendation.timeframe;
    document.getElementById("conviction").textContent = recommendation.conviction;
    document.getElementById("direction").textContent = recommendation.direction;
    document.getElementById("entry").textContent = `${formatNumber(
      recommendation.entry
    )} $`;
    document.getElementById("stop").textContent = `${formatNumber(
      recommendation.stop
    )} $`;
    document.getElementById("targets").textContent = recommendation.targets
      .map((t) => `${formatNumber(t)} $`)
      .join(" / ");
    document.getElementById("rr").textContent = `${recommendation.riskReward} : 1`;
    document.getElementById("risk-size").textContent = recommendation.riskSize;
    document.getElementById("risk-note").textContent = recommendation.riskNote;
  
    const keyLevels = document.getElementById("key-levels");
    keyLevels.innerHTML = "";
    recommendation.keyLevels.forEach((level) => {
      const li = document.createElement("li");
      const label = document.createElement("span");
      const value = document.createElement("span");
      label.textContent = level.label;
      value.textContent = `${formatNumber(level.value)} $`;
      li.append(label, value);
      keyLevels.appendChild(li);
    });
  
    const reasonsContainer = document.getElementById("reasons");
    reasonsContainer.innerHTML = "";
    recommendation.reasons.forEach((reason) => {
      const li = document.createElement("li");
      li.textContent = reason;
      reasonsContainer.appendChild(li);
    });
  
    document.getElementById("main-title").textContent =
      recommendation.mainScenario.title;
    document.getElementById("main-body").textContent =
      recommendation.mainScenario.body;
    document.getElementById("alt-title").textContent =
      recommendation.altScenario.title;
    document.getElementById("alt-body").textContent =
      recommendation.altScenario.body;
  
    const mainSteps = document.getElementById("main-steps");
    mainSteps.innerHTML = "";
    recommendation.mainScenario.steps.forEach((step) => {
      const li = document.createElement("li");
      li.textContent = step;
      mainSteps.appendChild(li);
    });
  
    const altSteps = document.getElementById("alt-steps");
    altSteps.innerHTML = "";
    recommendation.altScenario.steps.forEach((step) => {
      const li = document.createElement("li");
      li.textContent = step;
      altSteps.appendChild(li);
    });
  };
  
  const renderChart = () => {
    const recommendation = selectedRecommendation;
    const ctx = document.getElementById("priceChart").getContext("2d");
    const labels = Array.from(
      { length: recommendation.priceSeries.length + 3 },
      (_, i) => `ش/س ${i + 1}`
    );
  
    const gradient = ctx.createLinearGradient(0, 0, 0, 220);
    gradient.addColorStop(0, "rgba(74, 195, 255, 0.25)");
    gradient.addColorStop(1, "rgba(74, 195, 255, 0)");
  
    if (chartInstance) {
      chartInstance.destroy();
    }
  
    chartInstance = new Chart(ctx, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "السعر الحالي",
            data: recommendation.priceSeries,
            borderColor: "#4ac3ff",
            borderWidth: 2,
            fill: true,
            backgroundColor: gradient,
            tension: 0.35,
            pointRadius: 0,
            spanGaps: true,
          },
          {
            label: "السيناريو المحتمل",
            data: [
              ...Array(recommendation.priceSeries.length - 1).fill(null),
              ...recommendation.projectionMain,
            ],
            borderColor: "#7def9a",
            borderWidth: 2.2,
            borderDash: [6, 3],
            pointRadius: 3,
            tension: 0.3,
          },
          {
            label: "السيناريو البديل",
            data: [
              ...Array(recommendation.priceSeries.length - 1).fill(null),
              ...recommendation.projectionAlt,
            ],
            borderColor: "#ff8d8d",
            borderWidth: 2.2,
            borderDash: [4, 4],
            pointRadius: 3,
            tension: 0.3,
          },
          {
            label: "وقف الخسارة",
            data: Array(labels.length).fill(recommendation.stop),
            borderColor: "rgba(255, 123, 123, 0.7)",
            borderWidth: 1.3,
            borderDash: [5, 5],
            pointRadius: 0,
          },
          {
            label: "منطقة الدخول",
            data: Array(labels.length).fill(recommendation.entry),
            borderColor: "rgba(138, 213, 255, 0.7)",
            borderWidth: 1.3,
            borderDash: [5, 5],
            pointRadius: 0,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            backgroundColor: "#0f172a",
            borderColor: "rgba(74, 195, 255, 0.4)",
            borderWidth: 1,
            titleColor: "#e8efff",
            bodyColor: "#e8efff",
            padding: 10,
            callbacks: {
              label: (context) =>
                `${context.dataset.label}: ${formatNumber(context.parsed.y)} $`,
            },
          },
        },
        scales: {
          x: {
            grid: {
              color: "rgba(255,255,255,0.04)",
            },
            ticks: {
              color: "#90a4c1",
            },
          },
          y: {
            grid: {
              color: "rgba(255,255,255,0.04)",
            },
            ticks: {
              color: "#90a4c1",
              callback: (value) => `${formatNumber(value)} $`,
            },
          },
        },
      },
    });
  };
  
  const populateSelector = () => {
    const select = document.getElementById("ideaSelect");
    select.innerHTML = "";
    recommendations.forEach((idea) => {
      const option = document.createElement("option");
      option.value = idea.id;
      option.textContent = `${idea.asset} - ${idea.timeframe}`;
      select.appendChild(option);
    });
    select.value = selectedRecommendation.id;
    select.addEventListener("change", (e) => {
      const newSelection = recommendations.find((r) => r.id === e.target.value);
      if (newSelection) {
        selectedRecommendation = newSelection;
        renderSummary();
        renderChart();
      }
    });
  };
  
  document.addEventListener("DOMContentLoaded", () => {
    populateSelector();
    renderSummary();
    renderChart();
  
    document
      .getElementById("applyPlan")
      .addEventListener("click", () =>
        alert("تم تحديد خطة التنفيذ، تأكد من ضبط حجم الصفقة والوقف قبل الإرسال.")
      );
    document
      .getElementById("reviewRisk")
      .addEventListener("click", () =>
        alert("راجِع المخاطر: حجم المخاطرة، مستوى الوقف، وخيارات السيناريو البديل.")
      );
  });