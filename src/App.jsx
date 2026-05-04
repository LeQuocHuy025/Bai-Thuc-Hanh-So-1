import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>MENU BÁN HÀNG</h1>
      {/* MENU*/}
      <div className="menu">
        {/*CÀ PHÊ PHIN*/}
        <div className="category">
          <h2>Cà phê phin</h2>
          <div className="item">
            <span>Phin sữa đá</span>
            <span>29k - 39k - 45k</span>
          </div>
          <div className="item">
            <span>Phin đen đá</span>
            <span>29k - 35k - 39k</span>
          </div>
          <div className="item">
            <span>Bạc xỉu</span>
            <span>29k - 39k - 45k</span>
          </div>
        </div>

        {/*PHINDI*/}
        <div className="category">
          <h2>PhinDi</h2>
          <div className="item">
            <span>Hạnh nhân</span>
            <span>45k - 49k - 55k</span>
          </div>
          <div className="item">
            <span>Kem sữa</span>
            <span>45k - 49k - 55k</span>
          </div>
          <div className="item">
            <span>Choco</span>
            <span>45k - 49k - 55k</span>
          </div>
        </div>
        {/*TRÀ*/}
        <div className="category">
          <h2>Trà</h2>
          <div className="item">
            <span>Trà sen vàng</span>
            <span>45k - 55k - 65k</span>
          </div>
          <div className="item">
            <span>Trà thạch đào</span>
            <span>45k - 55k - 65k</span>
          </div>
          <div className="item">
            <span>Trà thanh đào</span>
            <span>45k - 55k - 65k</span>
          </div>
          <div className="item">
            <span>Trà vải</span>
            <span>45k - 55k - 65k</span>
          </div>
          <div className="item">
            <span>Trà đậu đỏ</span>
            <span>45k - 55k - 65k</span>
          </div>
        </div>

        {/*FREEZE*/}
        <div className="category">
          <h2>Freeze</h2>
          <div className="item">
            <span>Freeze trà xanh</span>
            <span>55k - 65k - 69k</span>
          </div>
          <div className="item">
            <span>Caramel phin freeze</span>
            <span>55k - 65k - 69k</span>
          </div>
          <div className="item">
            <span>Cookies & cream</span>
            <span>55k - 65k - 69k</span>
          </div>
          <div className="item">
            <span>Freeze socola</span>
            <span>55k - 65k - 69k</span>
          </div>
          <div className="item">
            <span>Classic phin freeze</span>
            <span>55k - 65k - 69k</span>
          </div>
        </div>

        {/*BÁNH*/}
        <div className="category">
          <h2>Bánh</h2>
          <div className="item">
            <span>Bánh chuối</span>
            <span>29k</span>
          </div>
          <div className="item">
            <span>Phô mai chanh dây</span>
            <span>29k</span>
          </div>
          <div className="item">
            <span>Bánh su kem</span>
            <span>29k</span>
          </div>
          <div className="item">
            <span>Tiramisu</span>
            <span>35k</span>
          </div>
          <div className="item">
            <span>Mousse cacao</span>
            <span>35k</span>
          </div>
          <div className="item">
            <span>Mousse đào</span>
            <span>35k</span>
          </div>
          <div className="item">
            <span>Sữa chua phô mai</span>
            <span>39k</span>
          </div>
        </div>

        {/*BÁNH MÌ QUE */}
        <div className="category">
          <h2>Bánh mì que</h2>
          <div className="item">
            <span>Pate</span>
            <span>19k</span>
          </div>
          <div className="item">
            <span>Gà phô mai</span>
            <span>19k</span>
          </div>
          <div className="item">
            <span>Bò sốt phô mai</span>
            <span>25k</span>
          </div>
        </div>
      </div>{" "}
      {/* COMBO */}
      <div className="combo-section">
        <div className="combo-box">
          <h2>HỨNG KHỞI</h2>
          <p>Phin Sữa Đá & Bánh Mì Que</p>

          <div className="combo-content">
            <div className="price-circle">39</div>

            <div className="combo-prices">
              <div>
                <p>Combo Nhỏ</p>
                <strong>39</strong>
              </div>
              <div>
                <p>Combo Vừa</p>
                <strong>47</strong>
              </div>
              <div>
                <p>Combo Lớn</p>
                <strong>49</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="combo-box">
          <h2>CHUYỆN TRÒ</h2>
          <p>Trà & Bánh Ngọt</p>

          <div className="combo-content">
            <div className="price-circle">69</div>

            <div className="combo-prices">
              <div>
                <p>Combo Nhỏ</p>
                <strong>69</strong>
              </div>
              <div>
                <p>Combo Vừa</p>
                <strong>75</strong>
              </div>
              <div>
                <p>Combo Lớn</p>
                <strong>79</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
      <button className="order-btn">Gọi ngay !!</button>
    </div>
  );
}

export default App;
