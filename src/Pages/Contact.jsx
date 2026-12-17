import { ArrowRight } from "lucide-react"
import { useForm } from "react-hook-form"
function Contact(){
    const {register , handleSubmit ,reset, formState:{errors}}=useForm()
    const onSubmit=(data)=>{
        console.log(data)
        reset()
    }
    return(
        <>
        <div className="w-full h-120 bg-[#F7F2E9] flex justify-center gap-2 border-t-[2px] border-[#c7b7a3]">
            <div className="w-[42%] h-75 flex flex-col gap-5 mt-10">
                <h1 className="text-[10px] [letter-spacing:2px]">CONTACT US</h1>
                <h1 className="text-6xl font-['Bodoni_Moda']">Get in touch</h1>
                <h1 className="text-[13.5px]">Looking for a particular book or have a question about</h1>
                <h1 className="text-[13.5px]">your order? We’d love to hear from you.</h1>
                <div className="w-70 h-[1px] bg-[#c7b7a3]"></div>
                <div>
                    <h1 className="text-[10px] [letter-spacing:2px] font-medium">EMAIL</h1>
                <h1 className="font-medium text-[12.5px] underline">hello@noirbooks.example</h1>
                </div>
            </div>

            <div className="w-[45%] h-100 bg-[#E9DDC9] mt-10">
               <div className=" pt-5 pl-5">
                 <h1 className="text-3xl font-['Bodoni_Moda']">Send a message</h1>
                <div className="flex justify-between pt-3">
                    <h1 className="text-[10px] font-medium">Name</h1>
                    <h1 className="text-[10px] font-medium pr-4">Email</h1>
                    <h1></h1>
                </div>
                <form onSubmit={handleSubmit(onSubmit)}>
                <div className="flex gap-3 flex mt-1">
                    <div className="flex flex-col gap-1">
                        <input {...register("name" ,{required:"complete"})}
                    type="text"
                    placeholder="Your name"
                    className="w-51 h-8 bg-[#F7F2E9] pl-2 pb-2  placeholder:text-[11px] placeholder:text-black"
                    />
                    {errors.name && <p className="text-red-700">{errors.name.message}</p>}
                    </div>
                    <div className="flex flex-col gap-1">
                         <input {...register("email",{required:"complete"})}
                     type="email"
                     placeholder="you@example.com"
                    className="w-51 h-8 bg-[#F7F2E9] pl-2 pb-2  placeholder:text-[11px] placeholder:text-black"
                    />
                    {errors.email && <p className="text-red-600">{errors.email.message}</p>}
                    </div>
                </div>
                <div className="mt-3 flex flex-col gap-1">
                    <h1 className="text-[10px] font-medium">Subject</h1>
                    <input {...register("subject",{required:"Complete"})}
                     type="text"
                    placeholder="What’s it about?"
                    className="w-105 h-8 bg-[#F7F2E9] pl-2 pb-2  placeholder:text-[11px] placeholder:text-black"
                    />
                    {errors.subject && <p className="text-red-500">{errors.subject.message}</p>}
                </div>
                 <div className="mt-3 flex flex-col gap-1">
                    <h1 className="text-[10px] font-medium">Message</h1>
                    <textarea {...register("message",{required:"Complete"})}
                    placeholder="Write your message…"
                    className="w-105 h-22 bg-[#F7F2E9] pl-2 pb-15  placeholder:text-[11px] placeholder:text-black"
                    />
                    {errors.message && <p className="text-red-500">{errors.message.message}</p>}
                </div>
               
                <button type="submit" className="w-30 h-9 bg-black text-white text-[10px] flex justify-center items-center gap-3 mt-3">
                        Send Message 
                        <ArrowRight size={13}></ArrowRight>
                        </button>
                         </form>
               </div>
            </div>
        </div>
        </>
    )
}
export default Contact