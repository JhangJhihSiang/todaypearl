// 'use client'

// import React from 'react'
// import Title from '@/components/Title'
// import Image from 'next/image'
// import { assets } from '@/assets/assets'
// import Navbar from '@/components/Navbar'


// const About = () => {


//   return (

//     <>

//       <Navbar />


//       <div>


//         <div className='text-4xl text-center pt-8 border-t'>

//           <Title 
//             text1={'關於'} 
//             text2={'今珠'} 
//           />

//         </div>


//         <div className='flex flex-col md:flex-row my-10 gap-16'>


//           {/* 左邊是圖片 */}

//           <Image
//             src={assets.hero_swiper_1}
//             className='w-full md:max-w-[450px]'
//             alt="about_img"
//           />



//           {/* 右邊是關於今珠的主要內容 */}

//           <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>

//             <p>『今珠』品牌成立於2023年，品牌發想取自於台灣人最愛用的諧音梗，以珍珠的諧音命名而成。</p>

//             <p>目前以珍珠飾品為主，主要活動於高雄區的市集中。</p>

//             <p>詳細擺攤資訊及最新產品消息會上傳臉書及ＩＧ，歡迎訂閱追蹤起來！</p>

//             <b className='text-gray-800'>我們的目標：</b>

//             <p>用珍珠飾品點亮你那不起眼的路人穿搭，提升你在路上的回頭率，提升你被搭訕的機率，捫心自問，不敢開口跟人說話的你與幸福擦身而過多少次了呢？讓珍珠飾品協助你建立與人聊天的第一句話，讓你多了些追求幸福的權利</p>

//           </div>


//         </div>



//         <div className='text-xl py-4'>

//           <Title 
//             text1={'為什麼'} 
//             text2={'選擇我們'} 
//           />

//         </div>


//         <div className='flex flex-col md:flex-row text-sm mb-20'>


//           {/* 今珠特色 1 */}

//           <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>

//             <b>品質保證：</b>

//             <p className='text-gray-600'>採用天然珍珠，從原料到成品均由設計師親自操刀</p>

//           </div>


//           {/* 今珠特色 2 */}

//           <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>

//             <b>美感保證：</b>

//             <p className='text-gray-600'>時刻掌握最新流行趨勢，踏在時尚潮流的浪尖上，像魯夫一樣航行於偉大的航道上</p>

//           </div>


//           {/* 今珠特色 3 */}

//           <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>

//             <b>物美價廉：</b>

//             <p className='text-gray-600'>在結合美與時尚的前提下，又不讓你的荷包大失血，用小小的金額就能讓你置身於巴黎時裝秀的伸展台上</p>

//           </div>


//         </div>


//       </div>


//     </>
    
//   )
// }


// export default About



'use client'

import React from 'react'
import Title from '@/components/Title'
import Image from 'next/image'
import { assets } from '@/assets/assets'
import Navbar from '@/components/Navbar'

const About = () => {
  return (
    <>
      <Navbar />

      {/* 1. 標題區：移出 px 容器，設定 border-t 與 w-full 達成全版橫線 */}
      <div className='w-full border-t border-gray-200'>
        <div className='text-4xl text-center pt-4'>
          <Title 
            text1={'關於'} 
            text2={'今珠'} 
          />
        </div>
      </div>

      {/* 2. 內容區：保留原本的比例與間距設定 */}
      <div className='px-4 md:px-[9vw]'>

        {/* 圖文區：保持 my-4 與 300px 圖片限制 */}
        <div className='flex flex-col md:flex-row my-4 gap-10 items-center'>

          {/* 左邊圖片 */}
          <Image
            src={assets.hero_swiper_1}
            className='w-full md:max-w-[300px] rounded-lg shadow-sm'
            alt="about_img"
          />

          {/* 右邊文字 */}
          <div className='flex flex-col justify-center gap-4 md:w-3/4 text-gray-600 text-sm md:text-base'>

            <p>『今珠』品牌成立於2023年，品牌發想來源於台灣人愛用的諧音梗，以『珍珠』的諧音命名而成。</p>

            <p>「每一顆珍珠，都是磨礪後的重生。好比人生，即使面對生活中各種挑戰，內心依然保有那份最真摯的純粹；而正是這份純粹，讓我們的時尚光芒更加耀眼。」</p>

            <p>目前以珍珠飾品為主，主要活動於高雄區的市集中。</p>

            <p className='hidden sm:block'>詳細擺攤資訊及最新產品消息會上傳臉書及ＩＧ，歡迎追蹤！</p>

            <div>
              <b className='text-gray-800'>我們的目標：</b>
              <p className='mt-1'>用珍珠飾品點亮你那不起眼的路人穿搭，提升你在路上的回頭率，協助你建立與人聊天的第一句話，讓你多了些追求幸福的權利</p>
            </div>
          </div>

        </div>

        {/* 3. 中間標題：py-2 */}
        <div className='text-xl py-2'>
          <Title 
            text1={'為什麼'} 
            text2={'選擇我們'} 
          />
        </div>

        {/* 4. 特色區：保持 sm:py-10 與 mb-10 */}
        <div className='flex flex-col md:flex-row text-sm mb-10'>

          <div className='border px-10 md:px-12 py-6 sm:py-10 flex flex-col gap-3 flex-1'>
            <b>品質保證：</b>
            <p className='text-gray-600'>採用天然珍珠，從原料到成品均由設計師親自操刀每一顆珍珠都是設計師精心挑選嚴格把關</p>
            <p className='text-gray-600'>採用天然珍珠，從原料到成品均由設計師親自操刀每一顆珍珠都是設計師精心挑選嚴格把關</p>

          </div>

          <div className='border px-10 md:px-12 py-6 sm:py-10 flex flex-col gap-3 flex-1'>
            <b>美感保證：</b>
            <p className='text-gray-600'>時刻掌握最新流行趨勢，踏在時尚潮流的浪尖上，像魯夫一樣航行於偉大的航道上</p>
          </div>

          <div className='border px-10 md:px-12 py-6 sm:py-10 flex flex-col gap-3 flex-1'>
            <b>物美價廉：</b>
            <p className='text-gray-600'>用小小的金額就能讓你置身於巴黎時裝秀的伸展台上</p>
          </div>

        </div>

      </div>
    </>
  )
}

export default About
