// Expanded week info with mom advice, baby development, nutrition & precautions
    const weekInfo = [
      {
        min: 1, max: 4,
        title: "Weeks 1–4 (Very Early Pregnancy)",
        baby: "Conception occurs. The blastocyst implants in the uterus. Placenta starts forming. Embryo is tiny (sesame seed size).",
        mom: "Take a pregnancy test if period is late. Start folic acid (400–600 mcg daily). Rest more, reduce stress.",
        nutrition: "Folic acid-rich foods: spinach, broccoli, lentils, oranges. Small frequent meals if nauseous. Drink plenty of water.",
        precautions: "Avoid alcohol, smoking, raw/undercooked meat/fish. Limit caffeine. No hot baths/saunas."
      },
      {
        min: 5, max: 8,
        title: "Weeks 5–8 (Major Organ Formation)",
        baby: "Heartbeat begins. Major organs form. Fingers/toes appear. Embryo size of a raspberry.",
        mom: "Book first prenatal visit. Take prenatal vitamins. Eat small meals to manage nausea.",
        nutrition: "Increase protein: eggs, fish, chicken, lentils. Iron: red meat, spinach, dates. Vitamin C: lemon, oranges.",
        precautions: "Avoid raw eggs/meat, unpasteurized dairy. No certain medications without doctor approval."
      },
      {
        min: 9, max: 12,
        title: "Weeks 9–12 (End of 1st Trimester)",
        baby: "All major organs formed. Reflexes develop. Size of a lime.",
        mom: "First ultrasound usually done. Energy may return. Light exercise if approved.",
        nutrition: "Calcium: milk, yogurt, paneer. Omega-3: fish (small fish), nuts. Continue iron & folic acid.",
        precautions: "Monitor blood pressure. Avoid high-mercury fish. Reduce sugar/salt."
      },
      {
        min: 13, max: 16,
        title: "Weeks 13–16 (2nd Trimester Starts)",
        baby: "Baby can hear sounds. Gender may be visible. Size of an avocado.",
        mom: "Enjoy this 'honeymoon phase'. Start light walking/yoga. Dental check-up recommended.",
        nutrition: "More vegetables & fruits. Fiber-rich foods to prevent constipation.",
        precautions: "Good posture to avoid back pain. Watch for unusual discharge."
      },
      {
        min: 17, max: 20,
        title: "Weeks 17–20 (Halfway Point)",
        baby: "First movements (quickening) felt. Size of a banana.",
        mom: "Anatomy scan usually done. Start counting kicks.",
        nutrition: "High-fiber: oats, fruits, vegetables. Protein & calcium continue.",
        precautions: "Braxton Hicks may start — stay hydrated."
      },
      {
        min: 21, max: 24,
        title: "Weeks 21–24 (Viability Milestone)",
        baby: "Lungs developing. Size of an ear of corn.",
        mom: "Glucose screening test. Stay active if possible.",
        nutrition: "Omega-3 for brain: fish, flaxseeds, walnuts.",
        precautions: "Monitor swelling. Avoid long standing."
      },
      {
        min: 25, max: 28,
        title: "Weeks 25–28 (3rd Trimester Begins)",
        baby: "Eyes open/close. Brain waves like newborn. Size of eggplant.",
        mom: "Start kick counting daily. Rest more.",
        nutrition: "Calcium & vitamin D: dairy, sunlight. Iron-rich foods.",
        precautions: "Shortness of breath normal — report severe symptoms."
      },
      {
        min: 29, max: 32,
        title: "Weeks 29–32",
        baby: "Bones harden. Practicing breathing. Size of pineapple.",
        mom: "Prepare hospital bag. More frequent check-ups.",
        nutrition: "Balanced meals, avoid heavy/spicy food.",
        precautions: "Watch for preeclampsia signs (swelling, headache)."
      },
      {
        min: 33, max: 36,
        title: "Weeks 33–36",
        baby: "Baby drops lower. Size of honeydew melon.",
        mom: "Weekly visits may start. Watch labor signs.",
        nutrition: "Light, nutritious meals. Lots of water.",
        precautions: "Distinguish false vs real contractions."
      },
      {
        min: 37, max: 40,
        title: "Weeks 37–40 (Full Term)",
        baby: "Fully developed. Ready for birth. Size ~7–8 lbs.",
        mom: "Hospital bag ready. Rest & relax.",
        nutrition: "Energy foods: dates, nuts, fruits.",
        precautions: "Monitor contractions, mucus plug, water breaking."
      },
      {
        min: 0, max: 999, // default / fallback
        title: "Current Stage",
        baby: "Your baby is growing rapidly. Development continues every day.",
        mom: "Continue prenatal care and healthy habits.",
        nutrition: "Balanced diet with prenatal vitamins.",
        precautions: "Stay in touch with your doctor."
      }
    ];

    function updateForm() {
      const method = document.getElementById('method').value;
      document.getElementById('lmpFields').classList.toggle('hidden', method !== 'lmp');
      document.getElementById('conceptionFields').classList.toggle('hidden', method !== 'conception');
      document.getElementById('ultrasoundFields').classList.toggle('hidden', method !== 'ultrasound');
      document.getElementById('ivfFields').classList.toggle('hidden', method !== 'ivf');
    }

    function getOrdinal(n) {
      const s = ["th", "st", "nd", "rd"];
      const v = n % 100;
      return n + (s[(v - 20) % 10] || s[v] || s[0]);
    }

    function calculateDueDate() {
      const method = document.getElementById('method').value;
      let edd = new Date();
      let today = new Date();
      let gestDays = 0;

      if (method === 'lmp') {
        const lmpStr = document.getElementById('lmpDate').value;
        if (!lmpStr) return alert("Enter LMP date");
        const lmp = new Date(lmpStr);
        const cycle = parseInt(document.getElementById('cycleLength').value) || 28;
        const adjustedLMP = new Date(lmp);
        adjustedLMP.setDate(adjustedLMP.getDate() + (cycle - 28));
        edd = new Date(adjustedLMP);
        edd.setDate(edd.getDate() + 280);
        gestDays = Math.floor((today - adjustedLMP) / 86400000);
      } else if (method === 'conception') {
        const concStr = document.getElementById('conceptionDate').value;
        if (!concStr) return alert("Enter conception date");
        const conc = new Date(concStr);
        edd = new Date(conc);
        edd.setDate(edd.getDate() + 266);
        gestDays = Math.floor((today - conc) / 86400000);
      } else if (method === 'ultrasound') {
        const usStr = document.getElementById('usDate').value;
        const weeks = parseInt(document.getElementById('usWeeks').value) || 0;
        const days = parseInt(document.getElementById('usDays').value) || 0;
        if (!usStr) return alert("Enter ultrasound date");
        const usDate = new Date(usStr);
        const gaDays = weeks * 7 + days;
        edd = new Date(usDate);
        edd.setDate(edd.getDate() + (280 - gaDays));
        gestDays = Math.floor((today - usDate) / 86400000) + gaDays;
      } else if (method === 'ivf') {
        const ivfStr = document.getElementById('ivfDate').value;
        const embryoAge = parseInt(document.getElementById('ivfEmbryoAge').value);
        if (!ivfStr) return alert("Enter IVF transfer date");
        const transfer = new Date(ivfStr);
        const fertDays = embryoAge;
        const fromFert = new Date(transfer);
        fromFert.setDate(fromFert.getDate() - fertDays);
        edd = new Date(fromFert);
        edd.setDate(edd.getDate() + 266);
        gestDays = Math.floor((today - fromFert) / 86400000);
      }

      if (gestDays < 0) return alert("Date cannot be in future");

      const weeks = Math.floor(gestDays / 7);
      const extraDays = gestDays % 7;
      const progress = Math.min((gestDays / 280) * 100, 100).toFixed(0);

      const eddDay = edd.getDate();
      const eddMonth = edd.toLocaleString('en-US', { month: 'short' });
      const eddYear = edd.getFullYear();

      document.getElementById('dueDay').textContent = eddDay;
      document.getElementById('dueMonth').textContent = `${eddMonth} ${eddYear}`;

      document.getElementById('weekNum').textContent = weeks;
      document.getElementById('weekOrdinal').textContent = getOrdinal(weeks);

      document.getElementById('progressFill').style.width = progress + '%';
      document.getElementById('progressText').textContent = progress + '%';
      document.getElementById('progressDesc').textContent = progress + '%';

      // Find matching week info
      let advice = weekInfo.find(item => weeks >= item.min && weeks <= item.max);
      if (!advice) advice = weekInfo.find(item => item.min === 0); // default

      // Show week advice card
      document.getElementById('weekAdvice').innerHTML = `
        <h3>${advice.title}</h3>
        <p><strong>Baby Development:</strong> ${advice.baby}</p>
        <p><strong>What Mom Should Do:</strong> ${advice.mom}</p>
        <p><strong>Nutrition Tips:</strong> ${advice.nutrition}</p>
        <p><strong>Precautions:</strong> ${advice.precautions}</p>
      `;

      document.getElementById('result').style.display = 'block';
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }

    updateForm();