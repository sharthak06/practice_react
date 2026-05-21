
import './App.css';
import ImageCarousel from './react-carousel/Carousel';
// import Post from './components/pagination/components/Post';
//import Stepper from './components/react_stepper/reactStepper';
//import OTP from './coponents/otp/OTP';


export default function App() {
  return <ImageCarousel />;
}








// export default function App() {
//   return <Post/>;
// }




// export default function App(){

//    const steps = [
//     {
//       label: "Personal Info",
//       content: <div>Personal Information Content</div>,
//     },
//     {
//       label: "Account Info",
//       content: <div>Account Info Content</div>,
//     },
//     {
//       label: "Payment",
//       content: <div>Payment Content</div>,
//     },
//     {
//       label: "Confirmation",
//       content: <div>Confirmation Content</div>,
//     },
//     {
//       label: "Review",
//       content: <div>Review Content</div>,
//     },
//   ];
//   return <Stepper steps= {steps}/>
// }


//otp
// function App() {
//   return (
//     <div><OTP/></div>
//   )
// }

// export default App


// // Ye component ek single toast ka logic aur design handle karta hai
// const Toast = ({ id, type, message, removeToast }) => {
//   // Har toast ka apna life-timer hoga
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       removeToast(id);
//     }, 3000); // 3 second baad ye khud ko remove karne ka order dega

//     // Cleanup function: Agar user ne manually close kar diya toh timer cancel kar do
//     return () => clearTimeout(timer);
//   }, [id, removeToast]);

//   // Type ke hisaab se color decide karna
//   const typeStyles = {
//     success: "bg-green-500",
//     error: "bg-red-500",
//     warning: "bg-orange-500",
//     info: "bg-blue-500",
//   };

//   return (
//     <div className={`flex items-center justify-between p-4 mb-2 min-w-[250px] rounded shadow-lg text-white font-semibold transition-all duration-300 ${typeStyles[type]}`}>
//       <span>{message}</span>
//       <button 
//         onClick={() => removeToast(id)} 
//         className="ml-4 text-xl font-bold opacity-70 hover:opacity-100"
//       >
//         ×
//       </button>
//     </div>
//   );
// };


