const fetch = require("node-fetch");
const fs = require('fs')

const urls = [
  [
    "https://tft.dakgg.io/api/v1/summoners/tw2/Elaina1-kck/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/%E4%B8%80%E7%94%9F%E5%A5%BD%E8%8C%B6%E5%AF%B6-0506/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/%E6%83%B3%E9%81%8E%E5%85%88%E5%81%9A%E5%A5%BD%E9%87%8D%E8%A6%81-tw2/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/lupius-1233/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/%E4%BD%90%E6%81%A9%E7%9A%84%E6%99%82%E7%A9%BA%E6%97%85%E8%B2%93-tw2/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/TWNanande-nana/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/Sinister-twn/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/GreenTea%E5%96%9D%E7%B6%A0%E8%8C%B6-9999/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/sym1101-OCEHK/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/TWTFTDummy0006-RIOT/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/TWTFTDummy0021-RIOT/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/Atjedia-IDN/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/kes-JP3/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/%E5%B0%8F%E9%9D%92%E8%9B%99%E8%88%87%E5%91%B1-tw2/matches?season=set15&page=1&queueId=1090&size=6"
  ],
  [
    "https://tft.dakgg.io/api/v1/summoners/tw2/%E8%87%AA%E8%B5%B0%E6%A3%8B%E5%A4%A9%E7%8E%8B-53187/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/RoyalMaple19-1919/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/10Hitomi06-TW2/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/lupius-1233/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/enchabi-twtft/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/%E6%B2%B3%E9%87%8E%E6%82%85%E5%AD%90-Hey27/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/%E9%98%BF%E5%85%8B%E6%B2%99-0702/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/TWTFTDummy0003-RIOT/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/%E4%B8%80%E6%B3%A2%E4%B8%8D%E8%B4%8F-5269/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/QAD%20FallHalp-HalpE/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/%E5%8D%83%E5%8D%83%E5%8D%83%E5%8D%83-111/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/Atjedia-IDN/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/TWTFTDummy0027-RIOT/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/1sqzz-219/matches?season=set15&page=1&queueId=1090&size=6",
  ],
  [
    "https://tft.dakgg.io/api/v1/summoners/tw2/Pencil-8875/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/%E5%B0%8F%E9%9D%92%E8%9B%99%E8%88%87%E5%91%B1-tw2/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/KND%20Timmy-Lttle/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/TWTFTDummy0017-RIOT/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/TWTFTDummy0031-RIOT/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/%E5%A4%AA%E5%B9%B3%E9%A4%8A%E8%B1%AC%E5%A0%B4%E5%A0%B4%E9%95%B7-tw2/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/TWTFTDummy0006-RIOT/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/%E4%B8%80%E7%94%9F%E5%A5%BD%E8%8C%B6%E5%AF%B6-0506/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/TWTFTDummy0008-RIOT/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/%E5%88%BA%E8%9D%9F%E5%90%9B-tw2/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/FW%20Haruru-no1/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/%E4%BD%90%E6%81%A9%E7%9A%84%E6%99%82%E7%A9%BA%E6%97%85%E8%B2%93-tw2/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/TWTFTDummy0002-RIOT/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/%E4%BA%8C%E7%AD%89%E5%85%B5-zzz/matches?season=set15&page=1&queueId=1090&size=6",
  ],
  [
    "https://tft.dakgg.io/api/v1/summoners/tw2/Pencil-8875/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/%E5%B0%8F%E9%9D%92%E8%9B%99%E8%88%87%E5%91%B1-tw2/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/TWTFTDummy0019-RIOT/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/%E5%A4%9C%E5%AE%88Yeso-0206/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/fisch-apac/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/2017FIFA-tw2/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/%E8%BF%AA%E8%A5%BF%E8%A5%BF-tw2/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/MGG%20Stryggar-mgg/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/%E8%87%AA%E8%B5%B0%E6%A3%8B%E5%A4%A9%E7%8E%8B-53187/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/TWTFTDummy0016-RIOT/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/RoyalMaple19-1919/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/MoGG-12345/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/TWTFTDummy0024-RIOT/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/tarakoGurdian-0120/matches?season=set15&page=1&queueId=1090&size=6",
  ],
  [
    "https://tft.dakgg.io/api/v1/summoners/tw2/TWTFTDummy0013-RIOT/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/FW%20Haruru-no1/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/SugarSugarSugar-0806/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/%E6%B2%B3%E9%87%8E%E6%82%85%E5%AD%90-Hey27/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/10Hitomi06-TW2/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/memebuster99-iayf/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/fisch-apac/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/RoyalMaple19-1919/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/TWNanande-nana/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/TWTFTDummy0007-RIOT/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/TWTFTDummy0022-RIOT/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/TWTFTDummy0032-RIOT/matches?season=set15&page=1&queueId=1090&size=6",
  ],
  [
    "https://tft.dakgg.io/api/v1/summoners/tw2/TWTFTDummy0018-RIOT/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/Disco-twn/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/TWTFTDummy0019-RIOT/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/raph1-tai1/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/10Hitomi06-TW2/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/Atjedia-IDN/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/DonnieG-sux/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/RoyalMaple19-1919/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/kaoru-3914/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/TWTFTDummy0008-RIOT/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/%E5%A4%9C%E5%AE%88Yeso-0206/matches?season=set15&page=1&queueId=1090&size=6",
    "https://tft.dakgg.io/api/v1/summoners/tw2/%E5%A4%AA%E5%B9%B3%E9%A4%8A%E8%B1%AC%E5%A0%B4%E5%A0%B4%E9%95%B7-tw2/matches?season=set15&page=1&queueId=1090&size=6",
  ]
];

async function fetchData(match, paramURL) {
  let i = 1; // start from 1 for human-friendly index
  for (const url of paramURL) {
    try {
      console.log(`\n🔹 Fetching URL #${i}: ${url}`);
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json();
      if (!data.matches || data.matches.length === 0) {
        console.log(`❌ No matches found for URL #${i}`);
      } else {
        const lastMatch = data.matches[data.matches.length - match];
        //console.log(`✅ Last Match [${i}]:`, JSON.stringify(lastMatch, null, 2));
        const content = `Match ${match} Lobby ${i}: \n ${JSON.stringify(lastMatch, null, 2)}`
        fs.writeFileSync(`results${match}_${i}.txt`, content, "utf-8");
      }
    } catch (err) {
      console.error(`🚨 Error on URL #${i}:`, err);
    }
    i++;
  }
}

async function main() {
  let match = 1;
  for (const val of urls) {
    await fetchData(match, val);
    match++;
  }
}

main(); // run