import React from 'react'
import "./Testmonials.css"
import next_icon from "../../src/assets/next_arrow.png"
import back_icon from "../../src/assets/back_arrow.png"
import user_1 from "../../src/assets/member1.jpg"
import user_2 from "../../src/assets/member2.jpg"
import user_3 from "../../src/assets/member3.jpg"
import user_4 from "../../src/assets/member4.jpg"




const Testmonials = () => {

    const slideForward = ()=>{

    }
    const slideBackward = ()=>{
        
    }

  return (
    <div className='testmonials'>
        <img src={next_icon} alt='' className='next-btn' onClick={slideForward}/>
        <img src={back_icon} alt='' className='back-btn' onClick={slideBackward}/>
        <div className=' slider'>
            <ul>
                <li>
                    <div className='slide'>
                        <div className='user-info'>
                            <img src={user_1}/>
                            <div>
                                <h3>william jacson 1</h3>
                                <span>America</span>
                            </div>
                        </div>
                        <p>"My stay at Lido Beach Hotel was absolutely 
                            amazing! The beach is clean, the
                             atmosphere is so relaxing, and the
                              staff made me feel right at home. 
                              I enjoyed the delicious meals by
                               the lakeside and the breathtaking
                                sunset views every evening. 
                                This place is perfect for both
                                 family outings and solo getaways.
                                  I can’t wait to visit again!"</p>
                    </div>
                </li>
                 <li>
                    <div className='slide'>
                        <div className='user-info'>
                            <img src={user_2}/>
                            <div>
                                <h3>william jacson 2</h3>
                                <span>America</span>
                            </div>
                        </div>
                        <p>"My stay at Lido Beach Hotel was absolutely 
                            amazing! The beach is clean, the
                             atmosphere is so relaxing, and the
                              staff made me feel right at home. 
                              I enjoyed the delicious meals by
                               the lakeside and the breathtaking
                                sunset views every evening. 
                                This place is perfect for both
                                 family outings and solo getaways.
                                  I can’t wait to visit again!"</p>
                    </div>
                </li>
                 <li>
                    <div className='slide'>
                        <div className='user-info'>
                            <img src={user_3}/>
                            <div>
                                <h3>william jacson 3</h3>
                                <span>America</span>
                            </div>
                        </div>
                        <p>"My stay at Lido Beach Hotel was absolutely 
                            amazing! The beach is clean, the
                             atmosphere is so relaxing, and the
                              staff made me feel right at home. 
                              I enjoyed the delicious meals by
                               the lakeside and the breathtaking
                                sunset views every evening. 
                                This place is perfect for both
                                 family outings and solo getaways.
                                  I can’t wait to visit again!"</p>
                    </div>
                </li>
                 <li>
                    <div className='slide'>
                        <div className='user-info'>
                            <img src={user_4}/>
                            <div>
                                <h3>william jacson 4</h3>
                                <span>America</span>
                            </div>
                        </div>
                        <p>"My stay at Lido Beach Hotel was absolutely 
                            amazing! The beach is clean, the
                             atmosphere is so relaxing, and the
                              staff made me feel right at home. 
                              I enjoyed the delicious meals by
                               the lakeside and the breathtaking
                                sunset views every evening. 
                                This place is perfect for both
                                 family outings and solo getaways.
                                  I can’t wait to visit again!"</p>
                    </div>
                </li>
            </ul>
        </div>
    </div>
  )
}

export default Testmonials
