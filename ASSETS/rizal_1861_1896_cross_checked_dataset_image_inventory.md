# José Rizal (1861–1896): Cross-Checked Audit, Separated Image Inventory & AI-Ready Dataset

This document separates all text and images from **`RIZAL_1861-1882'.pdf`**, **`Rizal-in-Europe-18821891.pdf`**, and **`Rizals-Life-1892-1896-1.pdf`**, summarizes historical and caption cross-check findings, maps every image with recommended standardized filenames, and formats the text into a machine-readable structure.

---

## 1. Cross-Check Audit (Discrepancies, Typos & Mismatches)

* **Biñan Schooling Date Conflict (`RIZAL_1861-1882'.pdf`, p. 6):** The heading states **1870** and the text notes a conflict between the 1948 marker (**1871**) and *José Rizal.com* (**1870**). Historically, Rizal left Calamba for Biñan in **June 1869** and returned to Calamba on **December 17, 1870** (the 1948 marker's "1871" is a known historical error on that plaque).
* **Misspelled Names & Typos Across PDFs:**
  * *"Capital Rizardo Carnicero"* (`Rizals-Life-1892-1896-1.pdf`, p. 4) $\rightarrow$ **Captain Ricardo Carnicero** (note: the August 26, 1892 entry on the same page spells it correctly).
  * *"Doroteo Ongjunco"* vs. *"Doroteo Ongjungco"* (`Rizals-Life-1892-1896-1.pdf`, p. 2) — standardized to **Doroteo Ongjunco**.
  * *"Dapatan"* (`Rizals-Life-1892-1896-1.pdf`, p. 2) $\rightarrow$ **Dapitan**.
  * *"Manla"* (`Rizals-Life-1892-1896-1.pdf`, p. 2) $\rightarrow$ **Manila**.
  * *"Valentin Ventura"* (`Rizal-in-Europe-18821891.pdf`, p. 9) $\rightarrow$ **Valentín Ventura**.
  * *"Pio Valenzuela"* (`Rizals-Life-1892-1896-1.pdf`, p. 6) $\rightarrow$ **Pío Valenzuela**.
  * *"Thewebsite"* (`RIZAL_1861-1882'.pdf`, p. 3) $\rightarrow$ *"The website"*.
* **Image-to-Caption & Historical Mismatches:**
  * **Madrid Exposition / Brindis Speech (`Rizal-in-Europe-18821891.pdf`, p. 3):** The two paintings shown next to the *Brindis* speech (September 25, 1884) depict **Juan Luna's *Spoliarium*** (left) and **Félix Resurrección Hidalgo's *Las Vírgenes Cristianas Expuestas al Populacho*** (right), though neither painting is explicitly named in the text.
  * **Eiffel Tower Photo (`Rizal-in-Europe-18821891.pdf`, p. 4):** Placed under the *Licentiate in Philosophy and Letters* (June 19, 1885) / *1885–1886 Paris & Heidelberg* section; the Eiffel Tower was completed for the **1889 Exposition Universelle**, making it anachronistic for 1885–1886.
  * **Guardia Civil Incident (`RIZAL_1861-1882'.pdf`, p. 13):** Grouped under **1881** alongside the commemorative medal wax model, whereas the famous Calamba Guardia Civil salute incident occurred in **1878** (during his vacation from UST).
  * **Katipunan Founding Date (`Rizals-Life-1892-1896-1.pdf`, p. 3):** The timeline lists **July 14, 1892** as the date of the deportation decree *and* founding of the Katipunan; historically, the Katipunan was founded on the night of **July 7, 1892** (the day Rizal's arrest was published in the *Gaceta de Manila*), while the deportation order to Dapitan was issued around July 7/14, 1892.
  * **Untagged / Unmatched Images:** Several images in `RIZAL_1861-1882'.pdf` and `Rizal-in-Europe-18821891.pdf` are modern/AI-style illustrations or uncaptioned historical photos (such as the portrait on p. 10 of `Rizal-in-Europe-18821891.pdf` or the street/building scenes on pp. 5 & 7).

---

## 2. Separated Image Inventory & Recommended Filenames

### A. `RIZAL_1861-1882'.pdf`
* **Page 2**
  * `rizal_1861_1882_p02_img01_jose_rizal_portrait.jpg` — Black-and-white portrait of José Rizal (matches cover theme).
* **Page 3**
  * `rizal_1861_1882_p03_img01_calamba_house_illustration.jpg` — Illustrated *bahay na bato* / ancestral house by water (unlabeled illustration).
  * `rizal_1861_1882_p03_img02_rizal_shrine_calamba_ncca.jpg` — Photo of the Rizal Shrine / house in Calamba, Laguna (captioned: *Source: NCCA*).
* **Page 4**
  * `rizal_1861_1882_p04_img01_baptismal_font_illustration.jpg` — Illustrated baptismal font with candle and lilies (paired with June 22, 1861 Baptism).
  * `rizal_1861_1882_p04_img02_baptismal_register_record.jpg` — Historical handwritten baptismal record page (paired with Baptism).
* **Page 5**
  * `rizal_1861_1882_p05_img01_candle_moth_books_illustration.jpg` — Illustrated candle, moth, and stacked books (thematic early childhood/reading/moth motif).
* **Page 6**
  * `rizal_1861_1882_p06_img01_binan_school_quill_illustration.jpg` — Illustrated nipa/wooden schoolhouse with book, inkwell, quill, and easel (paired with Biñan studies).
  * `rizal_1861_1882_p06_img02_school_of_dr_jose_p_rizal_binan.jpg` — Gate/sign of "School of Dr. Jose P. Rizal Site and Museum" (captioned: *Source: José Rizal.com*).
  * `rizal_1861_1882_p06_img03_phc_marker_rizal_in_binan_1948.jpg` — 1948 Philippine Historical Committee marker reading "1871" (captioned: *Source: José Rizal.com*; note date discrepancy vs. 1869–1870).
* **Page 7**
  * `rizal_1861_1882_p07_img01_gomburza_priests_portrait.jpg` — Historical image of GOMBURZA priests (Mariano Gómez, José Burgos, Jacinto Zamora).
* **Page 8**
  * `rizal_1861_1882_p08_img01_ateneo_municipal_historic_view.jpg` — Historical view of Ateneo Municipal / Manila buildings.
  * `rizal_1861_1882_p08_img02_student_room_oil_lamp_illustration.jpg` — Illustrated study desk, oil lamp, books, bed, and crucifix (paired with Ateneo / boarding student).
* **Page 9**
  * `rizal_1861_1882_p09_img01_scroll_laurel_wreath_illustration.jpg` — Illustrated diploma scroll with red wax seal and laurel wreath (paired with March 23, 1877 Bachelor of Arts with highest honors).
* **Page 10**
  * `rizal_1861_1882_p10_img01_ust_plaque_1960.jpg` — 1960 Philippine Historical Committee plaque for UST (1877–1882) (captioned: *Source: José Rizal.com*).
* **Page 11**
  * `rizal_1861_1882_p11_img01_laurel_medal_certificate_illustration.jpg` — Illustrated certificate and medal with laurel wreath (paired with academic/literary recognition).
  * `rizal_1861_1882_p11_img02_rizal_student_in_manila_1879.jpg` — Portrait labeled "Dr. Jose Rizal (a student in Manila) - 1879" (captioned: *Source: Wikimedia Commons*).
* **Page 12**
  * `rizal_1861_1882_p12_img01_liceo_artistico_literario_diploma.jpg` — Framed *Liceo Artístico-Literario de Manila* document/diploma (paired with *A la Juventud Filipina* / *Diploma de Honor*, Nov 22, 1879).
  * `rizal_1861_1882_p12_img02_classical_figures_lyre_illustration.jpg` — Classical/mythological figures with lyre and laurels before temple (paired with *El Consejo de los Dioses*, 1880).
* **Page 13**
  * `rizal_1861_1882_p13_img01_zarzuela_stage_river_illustration.jpg` — Stage performance outdoors by a river at dusk (paired with *Junto al Pasig*, Dec 8, 1880).
  * `rizal_1861_1882_p13_img02_carved_medallion_chisels_illustration.jpg` — Carved circular relief portrait with chisels and mallet (paired with 1881 wax model/medallion design).
* **Page 14**
  * `rizal_1861_1882_p14_img01_steamer_quill_papers_illustration.jpg` — Steamship at sunset with quill, inkwell, and manuscript pages (paired with 1882 departure / *Amor Patrio*).

### B. `Rizal-in-Europe-18821891.pdf`
* **Page 2**
  * `rizal_europe_1882_1891_p02_img01_steamship_salvadora_era.jpg` — Historical steamship photo (paired with May 3, 1882 departure aboard steamer *Salvadora*).
  * `rizal_europe_1882_1891_p02_img02_madrid_universidad_central_postcard.jpg` — Postcard "187 MADRID - La Universidad Central" with streetcar tracks.
  * `rizal_europe_1882_1891_p02_img03_el_amor_patrio_title_page_ruperto_oroz.jpg` — Printed cover/title page reading "EL AMOR PATRIO FORMACION Y DESARROLLO EN LA ESCUELA POR RUPERTO OROZ" (unexplained/mismatched title page vs. Rizal's *Amor Patrio* essay).
* **Page 3**
  * `rizal_europe_1882_1891_p03_img01_licenciado_en_medicina_diploma_1884.jpg` — *Universidad Central, Facultad de Medicina: Grado de Licenciado en Medicina* document (June 21, 1884).
  * `rizal_europe_1882_1891_p03_img02_luna_spoliarium_and_hidalgo_painting.jpg` — Composite/side-by-side image showing *Spoliarium* (left) and *Las Vírgenes Cristianas Expuestas al Populacho* (right), paired with Sept 25, 1884 *Brindis* speech.
* **Page 4**
  * `rizal_europe_1882_1891_p04_img01_universidad_central_filosofia_letras_record.jpg` — *Universidad Central, Facultad de Filosofía y Letras* academic record/expediente.
  * `rizal_europe_1882_1891_p04_img02_eiffel_tower_paris_view.jpg` — Historic view of the Eiffel Tower in Paris (anachronistic if dated to 1885–1886).
  * `rizal_europe_1882_1891_p04_img03_louis_de_wecker_portrait.jpg` — Portrait of ophthalmologist Louis de Wecker.
  * `rizal_europe_1882_1891_p04_img04_otto_becker_portrait.jpg` — Portrait of ophthalmologist Otto Becker.
* **Page 5**
  * `rizal_europe_1882_1891_p05_img01_forget_me_not_flowers_heidelberg.jpg` — Blue forget-me-not flowers (paired with 1886 *A las Flores de Heidelberg*).
  * `rizal_europe_1882_1891_p05_img02_uncle_toms_cabin_dover_cover.jpg` — Dover Thrift Editions cover of Harriet Beecher Stowe's *Uncle Tom's Cabin*.
  * `rizal_europe_1882_1891_p05_img03_historic_european_street_square.jpg` — Historic urban square/buildings (Berlin/Heidelberg era).
* **Page 6**
  * `rizal_europe_1882_1891_p06_img01_noli_me_tangere_original_cover.jpg` — Original cover design of *Noli Me Tángere* ("por J. Rizal").
  * `rizal_europe_1882_1891_p06_img02_maximo_viola_portrait.jpg` — Portrait of Máximo Viola.
* **Page 7**
  * `rizal_europe_1882_1891_p07_img01_rizal_operating_mother_eye_painting.jpg` — Painting of José Rizal performing an eye operation on Teodora Alonso (Aug 5, 1887 return).
  * `rizal_europe_1882_1891_p07_img02_fr_salvador_font_portrait.jpg` — Portrait labeled "El R. P. Amado de C. Burguera y Serrano" (paired with censorship friar Salvador Font).
* **Page 8**
  * `rizal_europe_1882_1891_p08_img01_hong_kong_street_rickshaw_1888.jpg` — Historic Hong Kong street scene with rickshaw and signage.
  * `rizal_europe_1882_1891_p08_img02_japan_procession_parasols_1888.jpg` — Hand-tinted historic photo of Japanese procession with umbrellas/parasols.
  * `rizal_europe_1882_1891_p08_img03_us_classical_building_1888.jpg` — Historic classical colonnade building in the United States.
  * `rizal_europe_1882_1891_p08_img04_london_holborn_viaduct_street.jpg` — Historic London street scene with horse-drawn carriages ("BURROUGHS, WELLCOME & CO").
* **Page 9**
  * `rizal_europe_1882_1891_p09_img01_morga_sucesos_1609_title_page.jpg` — Title page of Antonio de Morga's *Sucesos de las Islas Filipinas* (Mexico, 1609).
  * `rizal_europe_1882_1891_p09_img02_morga_sucesos_1890_rizal_edition.jpg` — Open book showing Rizal's 1890 annotated edition of *Sucesos de las Islas Filipinas* (Paris, Garnier Hermanos).
* **Page 10**
  * `rizal_europe_1882_1891_p10_img01_el_filibusterismo_cover_gomburza.jpg` — Cover of *El Filibusterismo* featuring GOMBURZA ("PADRE BURGOS, GOMEZ Y ZAMORA").
  * `rizal_europe_1882_1891_p10_img02_unlabeled_man_oval_portrait.jpg` — Oval black-and-white portrait of an unidentified man (placed next to *El Filibusterismo* / Valentín Ventura text).

### C. `Rizals-Life-1892-1896-1.pdf`
* **Page 2**
  * `rizal_1892_1896_p02_img01_la_liga_filipina_marker_tondo.jpg` — Historical marker for *La Liga Filipina* (3 Hulyo 1892, Ilaya St., Tondo, Manila).
* **Page 3**
  * `rizal_1892_1896_p03_img01_fort_santiago_detention_room_scene.jpg` — Museum/exhibit room scene with chain in foreground and figure seated at desk (paired with arrest/Fort Santiago detention).
* **Page 4**
  * `rizal_1892_1896_p04_img01_dapitan_landing_bronze_monument.jpg` — Bronze monument depicting Rizal's arrival/landing at Dapitan (with watermark *www.pinasmuna.com*).
  * `rizal_1892_1896_p04_img02_ricardo_carnicero_bust.jpg` — Sculpted bust of Captain Ricardo Carnicero.
* **Page 5**
  * `rizal_1892_1896_p05_img01_dapitan_nipa_house_on_stilts.jpg` — Elevated nipa/bamboo house in Dapitan surrounded by trees.
* **Page 7**
  * `rizal_1892_1896_p07_img01_josephine_bracken_portrait.jpg` — Black-and-white portrait of Josephine Bracken.
* **Page 9**
  * `rizal_1892_1896_p09_img01_military_court_trial_engraving.jpg` — Engraving of a military tribunal/court session (paired with Dec 26, 1896 trial).
  * `rizal_1892_1896_p09_img02_rizal_writing_mi_ultimo_adios_exhibit.jpg` — Museum diorama/wax figure of Rizal seated at a small table with a quill and lamp (paired with *Mi Último Adiós*).

---

## 3. AI-Ready Structured Text (Normalized & Cross-Checked)

```yaml
document_collection:
  title: "José Rizal: A Life That Shaped a Nation (1861–1896)"
  central_theme: >
    How José Rizal's experiences, writings, achievements, and sacrifices shaped
    Filipino national identity and understanding of heroism (kabayanihan) across
    education, social reform, and nationalism.

events:
  # --- PART I: 1861-1871 (CHILDHOOD AND EARLY INFLUENCES) ---
  - period: "1861-1871"
    phase: "Childhood and Early Influences"
    date: "1861-06-19"
    title: "Birth in Calamba, Laguna"
    summary: >
      Born José Protasio Rizal Mercado y Alonso Realonda, seventh of eleven children
      of Francisco Mercado and Teodora Alonso, in Calamba, Laguna (tenants of a
      Dominican-owned hacienda). Named "Protasio" after the feast-day saint on his
      birthday; first taught prayers and the alphabet at home by his mother.
    significance: >
      Cultivated a home environment valuing education, literature, critical thinking,
      and artistic expression, with Teodora Alonso central to his early learning.
    source_file: "RIZAL_1861-1882'.pdf"
    source_page: 3

  - period: "1861-1871"
    phase: "Childhood and Early Influences"
    date: "1861-06-22"
    title: "Baptism"
    summary: "Baptized in Calamba, Laguna, three days after birth."
    source_file: "RIZAL_1861-1882'.pdf"
    source_page: 4

  - period: "1861-1871"
    phase: "Childhood and Early Influences"
    date: "1865 (circa)"
    title: "Death of Sister Concepción"
    summary: >
      Younger sister Concepción ("Concha") died in childhood, marking Rizal's first
      experience of profound sorrow and loss.
    significance: >
      Shaped his sensitivity, empathy, and compassion, later reflected in his
      writings.
    source_file: "RIZAL_1861-1882'.pdf"
    source_page: 4

  - period: "1861-1871"
    phase: "Childhood and Early Influences"
    date: "1868"
    title: "First Trip to Manila"
    summary: >
      Traveled with his father to Manila and Antipolo, and visited older sister
      Saturnina at La Concordia College.
    significance: >
      Broadened his view beyond Calamba and showed early family support for women's
      education.
    source_file: "RIZAL_1861-1882'.pdf"
    source_page: 5

  - period: "1861-1871"
    phase: "Childhood and Early Influences"
    date: "1869-1870 (listed as 1870; marker shows 1871)"
    title: "Studies in Biñan, Laguna"
    summary: >
      Received formal instruction in Latin and other subjects under Justiniano Aquino
      Cruz and informal painting lessons from Cruz's father-in-law, Juancho. Left
      Biñan by steamer on December 17, 1870.
    cross_check_note: >
      Source text notes a date conflict between the 1948 marker ("1871") and
      JoseRizal.com ("1870"); historically his Biñan schooling ran June 1869 to
      December 17, 1870.
    significance: >
      Strengthened intellectual curiosity, artistic interest, and belief in
      education as a tool for societal improvement.
    source_file: "RIZAL_1861-1882'.pdf"
    source_page: 6

  # --- PART II: 1872-1877 (EDUCATION AND AWAKENING OF NATIONAL CONSCIOUSNESS) ---
  - period: "1872-1877"
    phase: "Education and the Awakening of National Consciousness"
    date: "1872-02-17"
    title: "Execution of GOMBURZA"
    summary: >
      Fathers Mariano Gómez, José Burgos, and Jacinto Zamora were executed by
      garrote in Bagumbayan following the Cavite Mutiny. Older brother Paciano had
      close ties to Father Burgos; Rizal later dedicated El Filibusterismo to the
      three priests.
    significance: >
      Became a lasting symbol of colonial injustice and a major catalyst for
      Filipino national consciousness and Rizal's political awareness.
    source_file: "RIZAL_1861-1882'.pdf"
    source_page: 7

  - period: "1872-1877"
    phase: "Education and the Awakening of National Consciousness"
    date: "1872-06"
    title: "Entered Ateneo Municipal de Manila"
    summary: >
      Studied at the Jesuit-run Ateneo Municipal, building strong foundations in
      languages, literature, arts, and moral formation with encouragement from
      teachers such as Fr. Francisco de Paula Sánchez.
    source_file: "RIZAL_1861-1882'.pdf"
    source_page: 8

  - period: "1872-1877"
    phase: "Education and the Awakening of National Consciousness"
    date: "1875"
    title: "Became a Boarding Student at Ateneo"
    summary: >
      Resided on campus as a boarding student, deepening academic discipline,
      literary work, and proximity to Jesuit mentors ahead of his 1877 graduation.
    source_file: "RIZAL_1861-1882'.pdf"
    source_page: 8

  - period: "1872-1877"
    phase: "Education and the Awakening of National Consciousness"
    date: "1877-03-23"
    title: "Completed Bachelor of Arts"
    summary: >
      Graduated from Ateneo Municipal with highest honors and aimed toward
      medicine, partly motivated by his mother's failing eyesight.
    significance: >
      Demonstrated discipline and the pattern of turning personal/family goals
      into broader service.
    source_file: "RIZAL_1861-1882'.pdf"
    source_page: 9

  - period: "1872-1877"
    phase: "Education and the Awakening of National Consciousness"
    date: "1877"
    title: "Entered the University of Santo Tomas"
    summary: >
      Enrolled initially in Philosophy and Letters, later pursued Medicine (partly
      due to his mother's failing eyesight), and studied surveying and related
      subjects at Ateneo.
    significance: >
      Reinforced education as essential for empowering Filipinos to recognize
      injustice and participate in society.
    source_file: "RIZAL_1861-1882'.pdf"
    source_page: 10

  # --- PART III: 1879-1882 (EARLY LITERARY WORKS AND DEVELOPING PATRIOTISM) ---
  - period: "1879-1882"
    phase: "Early Literary Works and Developing Patriotism"
    date: "1879"
    title: "A la Juventud Filipina (To the Filipino Youth)"
    summary: >
      Written at age 18; won first prize in a Liceo Artístico-Literario de Manila
      literary contest, urging Filipino youth to cultivate arts, sciences, and
      intellect for the country.
    significance: >
      Affirmed Filipino youth potential for national progress and linked heroism to
      developing abilities and serving society.
    source_file: "RIZAL_1861-1882'.pdf"
    source_page: 11

  - period: "1879-1882"
    phase: "Early Literary Works and Developing Patriotism"
    date: "1879-11-22"
    title: "Received the Diploma de Honor"
    summary: "Received formal recognition (Diploma de Honor) for A la Juventud Filipina."
    source_file: "RIZAL_1861-1882'.pdf"
    source_page: 12

  - period: "1879-1882"
    phase: "Early Literary Works and Developing Patriotism"
    date: "1880"
    title: "El Consejo de los Dioses (The Council of the Gods)"
    summary: >
      An allegorical literary work recognized in a literary competition, showcasing
      classical references alongside stage work such as Junto al Pasig at Ateneo.
    source_file: "RIZAL_1861-1882'.pdf"
    source_page: 12

  - period: "1879-1882"
    phase: "Early Literary Works and Developing Patriotism"
    date: "1880-12-08"
    title: "Junto al Pasig (Beside the Pasig)"
    summary: >
      Zarzuela (musical theatrical work) staged at Ateneo, demonstrating literary
      and theatrical versatility.
    source_file: "RIZAL_1861-1882'.pdf"
    source_page: 13

  - period: "1879-1882"
    phase: "Early Literary Works and Developing Patriotism"
    date: "1881"
    title: "Artistic Achievements and Encounter with Colonial Injustice"
    summary: >
      Recognized for a wax model design for a commemorative medal. Also experienced
      an assault by a Guardia Civil officer over a salute misunderstanding whose
      complaint was ignored.
    cross_check_note: >
      Placed under 1881 in the source PDF; the Calamba Guardia Civil salute assault
      historically occurred in 1878.
    significance: >
      Showcased visual arts talent while providing direct personal experience of
      unequal colonial justice.
    source_file: "RIZAL_1861-1882'.pdf"
    source_page: 13

  - period: "1879-1882"
    phase: "Early Literary Works and Developing Patriotism"
    date: "1882"
    title: "Amor Patrio (Love of Country)"
    summary: >
      Also known as El Amor Patrio; written in Barcelona after departing for Spain
      and published in Diariong Tagalog in Manila under the pen name Laong Laan.
    significance: >
      Marked Rizal's emergence as a writer with a national voice advocating love
      of country and Filipino creative/intellectual potential.
    source_file: "RIZAL_1861-1882'.pdf"
    source_page: 14

  # --- PART IV: 1882-1891 (RIZAL IN EUROPE) ---
  - period: "1882-1891"
    phase: "Journey to Europe and Intellectual Development"
    date: "1882-05-03"
    title: "Quiet Departure for Europe"
    summary: >
      Departed Manila aboard the steamer Salvadora under the name José Mercado,
      known to brother Paciano (who provided a 35-peso monthly allowance) rather
      than parents or Leonor Rivera. Stopped in Singapore en route to Europe to
      pursue advanced education and observe governance.
    source_file: "Rizal-in-Europe-18821891.pdf"
    source_page: 2

  - period: "1882-1891"
    phase: "Journey to Europe and Intellectual Development"
    date: "1882-1883"
    title: "Barcelona and Madrid"
    summary: >
      Arrived in Barcelona (June 1882), wrote "Amor Patrio," then moved to Madrid
      to study Medicine and Philosophy and Letters at Universidad Central de
      Madrid. Practiced fencing, painting, and languages; joined Circulo
      Hispano-Filipino (writing "Me Piden Versos") and, in 1883, the Acacia
      Masonic lodge to seek liberal reform support.
    source_file: "Rizal-in-Europe-18821891.pdf"
    source_page: 2

  - period: "1882-1891"
    phase: "Journey to Europe and Intellectual Development"
    date: "1884-06-21"
    title: "Licentiate in Medicine"
    summary: >
      Completed medical degree at Universidad Central de Madrid and pursued
      ophthalmology partly due to his mother's failing eyesight.
    source_file: "Rizal-in-Europe-18821891.pdf"
    source_page: 3

  - period: "1882-1891"
    phase: "Journey to Europe and Intellectual Development"
    date: "1884-09-25"
    title: "The Brindis Speech"
    summary: >
      Delivered a toast at a Madrid banquet honoring Juan Luna and Félix
      Resurrección Hidalgo after their Madrid Exposition triumphs, emphasizing
      Filipino talent, equality, and brotherhood against claims of racial/intellectual
      inferiority.
    source_file: "Rizal-in-Europe-18821891.pdf"
    source_page: 3

  - period: "1882-1891"
    phase: "Journey to Europe and Intellectual Development"
    date: "1885-06-19"
    title: "Licentiate in Philosophy and Letters"
    summary: >
      Earned a second degree at Universidad Central de Madrid, deepening
      foundations in literature, history, and philosophy.
    source_file: "Rizal-in-Europe-18821891.pdf"
    source_page: 4

  - period: "1882-1891"
    phase: "Journey to Europe and Intellectual Development"
    date: "1885-1886"
    title: "Eye Surgery Training in Paris and Heidelberg"
    summary: >
      Trained in ophthalmology under Louis de Wecker in Paris (late 1885) and Otto
      Becker in Heidelberg (1886), preparing to treat family members and
      reinforcing focus on education, equality, and reform.
    source_file: "Rizal-in-Europe-18821891.pdf"
    source_page: 4

  - period: "1882-1891"
    phase: "Creation of Noli Me Tángere"
    date: "1886"
    title: "A las Flores de Heidelberg (Flowers of Heidelberg)"
    summary: >
      Wrote a homesick poem in Germany inspired by Heidelberg flowers recalling the
      Philippines and loved ones.
    source_file: "Rizal-in-Europe-18821891.pdf"
    source_page: 5

  - period: "1882-1891"
    phase: "Creation of Noli Me Tángere"
    date: "1887-02-21"
    title: "Finishing the Noli Me Tángere Manuscript"
    summary: >
      Completed the novel manuscript in Berlin on February 21, 1887 (begun around
      1884 in Madrid and continued in Paris and Germany), inspired in part by
      Harriet Beecher Stowe's Uncle Tom's Cabin.
    source_file: "Rizal-in-Europe-18821891.pdf"
    source_page: 5

  - period: "1882-1891"
    phase: "Creation of Noli Me Tángere"
    date: "1887-03-21"
    title: "Noli Me Tángere Published in Berlin"
    summary: >
      Printed 2,000 copies in Berlin with a ~300-peso loan from friend Valentín
      Ventura (after pawning sister Saturnina's diamond ring during financial
      hardship). Title from the Gospel of John ("Touch Me Not"), dedicated "To My
      Fatherland," featuring Crisostomo Ibarra, María Clara, Padre Dámaso,
      Elias, and Sisa.
    significance: >
      Exposed colonial abuses and showed literature as a tool of resistance,
      awareness, and reform.
    source_file: "Rizal-in-Europe-18821891.pdf"
    source_page: 6

  - period: "1882-1891"
    phase: "Creation of Noli Me Tángere"
    date: "1887-08-05"
    title: "Return to the Philippines"
    summary: >
      Returned home after roughly five years abroad and performed an eye
      operation on his mother, Teodora Alonso.
    source_file: "Rizal-in-Europe-18821891.pdf"
    source_page: 6

  - period: "1882-1891"
    phase: "Creation of Noli Me Tángere"
    date: "1887-1888"
    title: "Opposition to the Noli"
    summary: >
      Faced hostility from conservative church and colonial authorities, including a
      censorship committee led by friar Salvador Font; departed for Hong Kong in
      February 1888 as danger mounted.
    source_file: "Rizal-in-Europe-18821891.pdf"
    source_page: 7

  - period: "1882-1891"
    phase: "Travels, Historical Research, and the Propaganda Movement"
    date: "1888-02 to 1888-05"
    title: "Hong Kong, Japan, and the United States"
    summary: >
      Spent about two weeks in Hong Kong, stayed in Japan (February–April 1888),
      and crossed the Pacific to the United States (April–May 1888), observing
      institutions and encountering racial discrimination.
    source_file: "Rizal-in-Europe-18821891.pdf"
    source_page: 7

  - period: "1882-1891"
    phase: "Travels, Historical Research, and the Propaganda Movement"
    date: "1888-05-24"
    title: "Arrival in London"
    summary: >
      Arrived in London and conducted extensive archival and rare-book research at
      the British Museum.
    source_file: "Rizal-in-Europe-18821891.pdf"
    source_page: 8

  - period: "1882-1891"
    phase: "Travels, Historical Research, and the Propaganda Movement"
    date: "1888-1890"
    title: "Annotating Morga's Sucesos de las Islas Filipinas"
    summary: >
      Prepared an annotated edition of Antonio de Morga's 1609 Sucesos de las
      Islas Filipinas, published in Paris in 1890, documenting pre-colonial
      Filipino culture and history to counter claims of backwardness.
    source_file: "Rizal-in-Europe-18821891.pdf"
    source_page: 8

  - period: "1882-1891"
    phase: "Travels, Historical Research, and the Propaganda Movement"
    date: "1889-1890"
    title: "Writing for La Solidaridad"
    summary: >
      Contributed to La Solidaridad in the Propaganda Movement advocating reform
      and equal rights, including "The Philippines a Century Hence" (1889–1890),
      "The Indolence of the Filipino" (1890), "Los Agricultores Filipinos"
      (1889), and "Letter to the Young Women of Malolos" (1889).
    significance: >
      Demonstrated heroism through public education and critical civic analysis
      across society, economy, history, and women's empowerment.
    source_file: "Rizal-in-Europe-18821891.pdf"
    source_page: 9

  - period: "1882-1891"
    phase: "El Filibusterismo and Deepening Political Ideas"
    date: "1891"
    title: "Publication of El Filibusterismo in Ghent"
    summary: >
      Published El Filibusterismo in Ghent, Belgium, with assistance from friends
      including Valentín Ventura, dedicated to GOMBURZA and featuring Simoun,
      Basilio, Isagani, Cabesang Tales, and Padre Florentino.
    significance: >
      Examined the consequences of prolonged oppression, failed reform, revenge,
      and violent struggle, prompting moral reflection on means and ends.
    source_file: "Rizal-in-Europe-18821891.pdf"
    source_page: 9

  # --- PART V: 1892-1896 (RETURN, DAPITAN EXILE, TRIAL & EXECUTION) ---
  - period: "1892-1896"
    phase: "Return to the Philippines and Arrest"
    date: "1892-06-26"
    title: "Return to Manila from Hong Kong"
    summary: >
      Arrived in Manila from Hong Kong and recorded being met by Spanish
      authorities and having luggage inspected upon arrival.
    source_file: "Rizals-Life-1892-1896-1.pdf"
    source_page: 2

  - period: "1892-1896"
    phase: "Return to the Philippines and Arrest"
    date: "1892-07-03"
    title: "Founding of La Liga Filipina"
    summary: >
      Founded La Liga Filipina at Doroteo Ongjunco's residence on Ilaya Street,
      Tondo, Manila, to unite Filipinos and promote mutual aid, education,
      agriculture, commerce, and peaceful reforms.
    source_file: "Rizals-Life-1892-1896-1.pdf"
    source_page: 2

  - period: "1892-1896"
    phase: "Return to the Philippines and Arrest"
    date: "1892-07-06 to 1892-07-14"
    title: "Arrest, Detention at Fort Santiago, and Deportation Order"
    summary: >
      Arrested on July 6, 1892 and detained at Fort Santiago over allegedly
      subversive leaflets found in sister Lucia's belongings; ordered deported to
      Dapitan (July 14, 1892), writing a farewell letter to family before
      embarking. (Katipunan founded by Andrés Bonifacio and fellow revolutionaries;
      PDF lists July 14, 1892, whereas standard history records July 7, 1892).
    source_file: "Rizals-Life-1892-1896-1.pdf"
    source_page: 3

  - period: "1892-1896"
    phase: "Exile in Dapitan"
    date: "1892-07-15 to 1892-07-17"
    title: "Departure and Arrival in Dapitan"
    summary: >
      Transported aboard the steamer Cebu (departing July 15) and arrived in
      Dapitan, Mindanao (July 17), placed under Captain Ricardo Carnicero at the
      start of a four-year exile.
    source_file: "Rizals-Life-1892-1896-1.pdf"
    source_page: 4

  - period: "1892-1896"
    phase: "Exile in Dapitan"
    date: "1892-08-26 and 1892-09-21"
    title: "Poem to Captain Carnicero and Lottery Winnings"
    summary: >
      Wrote A Don Ricardo Carnicero on August 26, 1892; on September 21, 1892,
      won second prize in the government lottery with Captain Carnicero and
      Francisco Equilior, using his share to buy land in Talisay for his home,
      school, and farming.
    source_file: "Rizals-Life-1892-1896-1.pdf"
    source_page: 4

  - period: "1892-1896"
    phase: "Exile in Dapitan"
    date: "1892-1896"
    title: "Community Education, Medicine, Agriculture, Public Works, and Science"
    summary: >
      Established a school for local boys combining academics, discipline,
      physical training, and practical skills; practiced medicine and
      ophthalmology; cultivated Talisay land and livelihood projects; designed a
      community water supply system, drainage, and public spaces; collected
      specimens and corresponded with European scientists (with species named in
      his honor: Draco rizali, Rhacophorus rizali, and Apogonia rizali).
    source_file: "Rizals-Life-1892-1896-1.pdf"
    source_page: 5

  - period: "1892-1896"
    phase: "Exile in Dapitan"
    date: "1895"
    title: "Meeting Josephine Bracken"
    summary: >
      Met Josephine Bracken, who came to Dapitan with adoptive father George Taufer
      for eye treatment; Rizal and Bracken formed a relationship and lived
      together in Dapitan.
    source_file: "Rizals-Life-1892-1896-1.pdf"
    source_page: 7

  - period: "1892-1896"
    phase: "Exile in Dapitan"
    date: "1896-06"
    title: "Visit of Pío Valenzuela"
    summary: >
      Katipunan emissary Pío Valenzuela visited Rizal in Dapitan to consult on the
      planned uprising; Rizal reportedly advised against a premature revolution due
      to insufficient preparation and resources.
    source_file: "Rizals-Life-1892-1896-1.pdf"
    source_page: 7

  - period: "1892-1896"
    phase: "Departure, Arrest, Trial, and Execution"
    date: "1896-07-31 to 1896-11-03"
    title: "Departure from Dapitan, Revolution Outbreak, Arrest, and Return to Manila"
    summary: >
      Left Dapitan on July 31, 1896 to serve as a volunteer physician in Cuba.
      Following the discovery of the Katipunan and outbreak of the Philippine
      Revolution (August 19, 1896), Rizal was detained en route, sent to Spain
      aboard Isla de Panay (September 3–4), arrested in Barcelona and held at
      Montjuïc Castle (October 6), and returned to Manila for imprisonment at
      Fort Santiago (November 3).
    source_file: "Rizals-Life-1892-1896-1.pdf"
    source_page: 8

  - period: "1892-1896"
    phase: "Departure, Arrest, Trial, and Execution"
    date: "1896-12-26 to 1896-12-30"
    title: "Military Trial, Mi Último Adiós, and Execution at Bagumbayan"
    summary: >
      Sentenced to death by a military court on December 26, 1896 on charges of
      rebellion, sedition, and illegal association; composed Mi Último Adiós
      before execution; executed by firing squad at Bagumbayan around 7:00 a.m.
      on December 30, 1896 at age 35.
    significance: >
      Strengthened Filipino nationalism and inspired the ongoing struggle for
      independence.
    source_file: "Rizals-Life-1892-1896-1.pdf"
    source_page: 9
```

---

## 4. Reference Sources Listed in the PDFs
* *Rizal's Own Story of His Life* (Project Gutenberg)
* *José Rizal.com* ("José Rizal Biography"; "A la Juventud Filipina")
* National Historical Commission of the Philippines (NHCP) ("José Rizal series" via *Philstar*; *nhcp.gov.ph*)
* National Commission for Culture and the Arts (NCCA)
* Biblioteca Nacional de España (*Rizal, escritor*)
* *Philippine Daily Inquirer* ("Rizal, the Atenean") & *Philstar* ("Today in the past")
* *Wikipedia* ("Gomburza") and secondary biographies (Coates, Guerrero, Ocampo, Schumacher, Zaide)