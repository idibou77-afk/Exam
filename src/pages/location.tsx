import { Outlet, Link } from "react-router-dom";
import img from "../assets/Group 1116606595 (1).png"
import img1 from "../assets/notifications.png"
import img2 from "../assets/Icon.png"


const Location = () => {
  return (
    <div>
      <header className="bg-[#1C2536] p-[16px] flex justify-center gap-[280px]">
        <div className="flex items-center gap-[200px]">
          <div>
          <img src={img} alt="Logo" />
        </div>
        <div className="mt-[8px]">
          <input  type="search" placeholder="Search" className="text-[20px] p-[6px] text-[#FFFFFF] border-none" />
          
        </div>
        </div>
        <nav className="flex gap-[70px]">
         
        </nav>
        <div className="flex items-center gap-[20px]">
          <img className="" src={img1} alt="" />
          <select name="" id="" className="p-[7px] w-[160px] text-[#FFFFFF]">
            <option value=""> toirzoda idiboy</option>
            <option value="">  idiboy toirzoda</option>
            <option value=""> toirzoda idiboy</option>
          </select>
        </div>
      </header>

      <main>
       <div className="flex">
        <div className="w-[330px] bg-[#1C2536] h-[960px] "><br/><br/><br/>
          <div className="flex items-center p-[12px] gap-[22px] text-[#FFFFFF] ml-[30px] border border-[#FFFFFF] w-[280px] rounded-[7px]">
            <img className="ml-[14px]" src={img2} alt="" />
            <Link to="/" className="text-[20px]">Dashboard</Link>
          </div>
          <div className="flex items-center p-[12px] gap-[22px] bg-[#FFFFFF] text-[#1C2536] ml-[30px] border border-[#FFFFFF] w-[280px] rounded-[7px] mt-[20px]">
            <img className="ml-[14px] w-[30px]"  src="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTKLhgC6LQsSbJBvC6E0G4l3d6aqtGKCHik6CzMkS2JeqkBz5Rr" alt="" />
            <Link to="/blog" className="text-[20px]">Dashboard</Link>
          </div>
          <div className="flex items-center p-[12px] gap-[22px] text-[#FFFFFF] ml-[30px] border border-[#FFFFFF] w-[280px] rounded-[7px] mt-[20px]">
            <img className="ml-[14px] w-[30px]"  src="https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcT6vq5gW5TxFJR_W4hA7FE5pcv5Agup9_VjZEqHkSJcqmLFOULQ" alt="" />
            <Link to="/contacts" className="text-[20px]">Dashboard</Link>
          </div>
          <div className="flex items-center p-[12px] gap-[22px] text-[#FFFFFF] ml-[30px] border border-[#FFFFFF] w-[280px] rounded-[7px] m-[20px]">
            <img className="ml-[14px] w-[30px]"  src="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQ1WsXfj2bB2NalhcbY8IkgGiktaBH5PaKmRWpxN_xUvrmWlyWD" alt="" />
            <Link to="/service" className="text-[20px]">Dashboard</Link>
          </div>
           
        </div>
        <div>
           <Outlet />
        </div>
       </div>
      </main>

      <footer>
        <h1>Footer</h1>
      </footer>
    </div>
  );
};

export default Location;
 