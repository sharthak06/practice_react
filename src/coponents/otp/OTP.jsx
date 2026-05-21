import {useRef, useState,useEffect} from 'react'


 export default function OTP({otpLength = 6} ) {

  const [otpfields,setotpfields] = useState(new Array(otpLength).fill(""));
  const ref = useRef([]);
  const handleKey = (e ,index) => {
    const key = e.key;
     if (key === "ArrowLeft") {
      if (index > 0) ref.current[index - 1].focus();
      return;
    }
    if (key === "ArrowRight") {
      if (index + 1 < otpfields.length) ref.current[index + 1].focus();
      return;
    }
    
     const copyOtpField = [...otpfields];
     if(key === "Backspace"){
      console.log("delete clicked");
      copyOtpField[index] = "";
      setotpfields(copyOtpField);
      if(index > 0) ref.current[index-1].focus();
      return;

     }

    if(isNaN(key)){
      return;
    }
    copyOtpField[index] = key;
    if(index +1 < otpfields.length) ref.current[index+1].focus();
    setotpfields(copyOtpField);

  };
   useEffect(() => {
    ref.current["0"].focus();
  }, []);

    
   return (
    <div className="container">
      {otpfields.map((value, index) => {
        return (
          <input
            key={index}
            ref={(currentInput) => (ref.current[index] = currentInput)}
            type="text"
            value={value}
            onKeyDown={(e) => handleKey(e, index)}
          />
        );
      })}
    </div>
  );
}
