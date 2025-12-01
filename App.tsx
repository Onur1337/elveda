import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Moon, Volume2, VolumeX } from 'lucide-react';
import StarBackground from './components/StarBackground';
import TypewriterText from './components/TypewriterText';

const storyLines = [
  "Selam, ben Onur.",
  "19 yaşındayım. Bursa’da doğdum ve büyüdüm. Hayatım boyunca yüzlerce arkadaşlık yaptım ama sadece birkaç tanesi gerçekten düzgün arkadaşım olabildi ve beni sevindirdi. “İyi ki tanımışım.” dedim onlara.",
  "Küçükken dışarıdan zorluk çekmiyormuş gibi görünsem de her zaman dışlanan, sevilmeyen, zorbalığa uğrayan ve ailelerin bile reddettiği tek insan bendim. Bu yüzden eve kapandım.",
  "Evde, sanal ortamda arkadaşlıklar kurdum. Bazı kahpeleri, bazı gerçek dostları orada tanıdım.",
  "Gerçek hayatta da ilişkilere girdim ama hiçbirisi sevgimi hak etmedi. Hep sevgi göstermeye çalıştım ama karşılığında hep bir hiçlik aldım.",
  "Bazen hayal kurmak istedim, ama hayallerimin bile bir geleceği olmadığını düşündüğüm günden beri onları da bir kenara attım.",
  "Doğruyu, yanlışı, her şeyi düşündüm ve artık pozitifliğimi kaybettim. Tek derdim para değildi; mutlu olmaktı.",
  "Ama maalesef mutlu da olamadım. İstediğim hiçbir şeyi elde edemediğim sürece nasıl mutlu olabilirdim ki? Yavaş yavaş kendimi kaybetmeye başladığımı fark ettim.",
  "Ama yine de hayatımda güzel anlar da oldu. Bazı arkadaşlarımla buluştum, bazılarıyla buluşamasam bile onlarla konuşmak bile beni mutlu etmeye yetti.",
  "Belki onlara sevgimi tam olarak hissettiremedim, belki duygularımı gösterme konusunda yetersiz kaldım… ama gerçekten hepsini önemsiyordum.",
  "Onlarla geçirdiğim her an, bana “yalnız değilim” duygusunu kısa da olsa hissettirdi. Onlarla gülerken içimde bir yerlerde hâlâ kırık bir çocuk duruyordu ama yine de o dakikalık mutluluklar bana iyi geliyordu.",
  "Hayatımın karmaşasına rağmen bana değer veren birkaç insanın varlığını bilmek bile içimde hafif bir ışık yakıyordu.",
  "Bazen düşünüyorum… Keşke herkes bilseydi ne kadar sevdiğimi, ne kadar değer verdiğimi. Keşke yanımda olduklarında hissetselerdi içimdeki minneti.",
  "Çünkü ben kimseyi kolay kolay hayatıma almadım; aldığım insanları da hep kalbimde bir yere koydum.",
  "Ama yine de bazen sanki kimse beni tam olarak anlayamadı. O yüzden sustum. Duygularımı içime attım. Sevgimi göstermeye çalıştım ama belki de yanlış yerlerde, yanlış şekillerde gösterdim.",
  "Beni kıran insanlar da oldu, beni iyileştiren insanlar da… fakat hepsinden bir şey öğrendim.",
  "Ve bütün yaşadıklarıma rağmen içimde bir şey hiç ölmedi: dayanma gücüm.",
  "Her ne kadar kırılmış olsam da, her ne kadar yalnız hissetsem de bir yanım hâlâ “devam et” diyordu. Çünkü yıllardır bana yapılan bunca şeye rağmen hâlâ sevebiliyorsam… hâlâ birine değer