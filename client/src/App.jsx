import "./App.css";
import SearchBar from "./components/SearchBar";
import TripList from "./components/TripList";

function App() {
  const trips = [
    {
      eid: "1",
      title: "คู่มือเที่ยวเกาะช้าง กิน เที่ยว พักที่ไหนดี? อ่านจบครบที่เดียว!",
      description:
        "วันว่างนี้ไปเที่ยวเกาะช้างกัน พร้อมทำกิจกรรมต่าง ๆ เช่น เที่ยวน้ำตก ล่องเรือชมป่าชายเลน ขี่ช้างท่องป่า ผจญภัยเหนือยอดไม้ และดำน้ำตื้น",
      url: "https://www.wongnai.com/trips/travel-koh-chang",
      photos: [
        "https://img.wongnai.com/p/1600x0/2019/07/02/3c758646aa6c426ba3c6a81f57b20bd6.jpg",
        "https://img.wongnai.com/p/1600x0/2019/07/02/6a2733ab91164ac8943b77deb14fdbde.jpg",
        "https://img.wongnai.com/p/1600x0/2019/07/02/941dbb607f0742bbadd63bbbd993e187.jpg",
        "https://img.wongnai.com/p/1600x0/2019/07/02/bd1d256256c14c208d0843a345f75741.jpg",
      ],
      tags: ["เกาะ", "ทะเล", "จุดชมวิว", "ธรรมชาติ", "ตราด"],
    },
  ];

  return (
    <div className="App">
      <h1 className="page-title">เที่ยวไหนดี</h1>
      <SearchBar />
      <TripList trips={trips} />
    </div>
  );
}

export default App;