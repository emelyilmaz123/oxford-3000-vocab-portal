# Oxford 3000™ İngilizce Kelime Çalışma Portalı (American English)

Bu projeyi, Oxford Üniversitesi tarafından belirlenen ve İngilizce öğreniminde en önemli 3000 kelimeyi içeren **Oxford 3000** listesini daha interaktif ve keyifli bir şekilde çalışabilmek için geliştirdim. Tamamen cam morfizmli (glassmorphism) tasarıma sahip modern bir web portalıdır.

## 🛠️ Kullanılan Teknolojiler
Bu projeyi geliştirmek için şu dilleri ve araçları kullandım:
*   **Python:** PDF dosyasından verilerin ayıklanması, düzenlenmesi ve Türkçe çevirilerle eşleştirilip veri tabanına dönüştürülmesi aşamasında kullandım.
*   **HTML5:** Arayüzün iskeletini ve çalışma sayfalarını yapılandırmak için kullandım.
*   **CSS3 (Vanilla CSS):** Cam efekti (glassmorphism) ve 3D kart dönme animasyonları gibi modern görsel tasarımları oluşturmak için kullandım.
*   **JavaScript:** Arama, filtreleme, test modülü ve kelimeleri sesli okutma (Web Speech API) mantığını kodlamak için kullandım.

## 🌟 Özellikler
*   **Tamamı Çevrimdışı (Offline) Çalışma:** Sunucu veya API anahtarına ihtiyaç duymadan doğrudan `index.html` dosyası üzerinden çalışacak şekilde tasarladım.
*   **İnteraktif Kelime Kartları (Flashcards):** Tıklayarak kelimelerin Türkçe karşılıklarını görebileceğiniz ve ses ikonuna tıklayarak telaffuzlarını dinleyebileceğiniz kartlar ekledim.
*   **Gelişmiş Filtreleme & Arama:** Kelimeleri CEFR seviyelerine (A1-B2) ve kelime türlerine (isim, fiil, sıfat vb.) göre filtreleme ve anlık arama özellikleri ekledim.
*   **Test Modu (Quiz):** Kelime bilgisini pekiştirmek için 10 soruluk rastgele test modülü kurdum.
*   **İlerleme Takibi (Persistence):** Öğrenilen kelimeleri tarayıcının `localStorage` alanına kaydederek ilerlemenin kalıcı olmasını sağladım.

## 🚀 Nasıl Çalıştırılır?
Projeyi bilgisayarınıza indirip klasörün içindeki `index.html` dosyasına çift tıklayarak tarayıcınızda doğrudan çalıştırabilirsiniz.

---

# Oxford 3000™ English Vocabulary Practice Portal (American English)

I developed this interactive, premium glassmorphism study portal to master the **Oxford 3000** vocabulary list (the most important 3,000 words in English) in a clean, modern way.

## 🛠️ Built With
*   **Python:** Used to parse the PDF, clean the data, translate missing entries, and compile it all into a JSON/JS database.
*   **HTML5:** Used for the application skeleton and interactive views.
*   **CSS3:** Used for the glassmorphism theme and 3D card-flipping animations.
*   **JavaScript:** Used for the search/filtering system, quiz engine, Text-to-Speech integration, and localStorage progress saving.

## 🌟 Features
*   **Fully Offline:** Designed to run locally via `index.html` without needing any servers or API configurations.
*   **Interactive Flashcards:** Click to flip cards to reveal Turkish meanings and play audio pronunciations using the browser's Text-to-Speech (TTS).
*   **Advanced Filtering & Search:** Search words instantly, filter by CEFR levels (A1 to B2), or parts of speech.
*   **Quiz Mode:** Test your knowledge with randomized 10-question multiple-choice quizzes.
*   **Progress Tracking:** Saves learned words to browser's `localStorage` to keep progress across sessions.
