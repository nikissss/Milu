import './buynow.css';
import { FaGoogle, FaApple, FaFacebook, FaEnvelope } from "react-icons/fa";

export default function BuyNow() {
    return (
        <div className='bg-gray-100'>
            <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow">
                <div className='navbar'>
                    <img src={require('../assets/envato.png')} alt="Logo" className="w-32 mt-2 ml-4 mb-2" />
                    <div className='sidenav'>
                        <button className="button1">Create an Envato account</button>
                        <img src={require('../assets/cart.png')} />
                        <button className="button1">Sign In</button>
                    </div>
                </div>
            </nav>
            <div className="min-h-screen bg-gray-100 flex justify-center pt-10 ">
                <div className="w-full max-w-5xl flex gap-10">

                    {/* LEFT SECTION */}
                    <div className='pt-8 space-y-5'>
                        <div className="bg-white p-8 rounded border border-gra-300 shadow w-2/3 left">
                            <div className="flex justify-between items-center">
                                <h2 className="text-lg font-semibold">Create Account</h2>
                                <div className='flex'>
                                    <p>Already have an account?</p>
                                    <button className="bg-gray-500 text-sm text-gray-600 p-2 rounded">
                                        SigIn
                                    </button>
                                </div>
                            </div>
                            <hr className="my-4" />
                            {/* Social Buttons */}
                            <div className="mt-6 space-y-4">
                                <button className="w-full border rounded py-3 flex items-center justify-center gap-3 hover:bg-gray-50">
                                    <FaGoogle />
                                    Continue with Google
                                </button>

                                <button className="w-full border rounded py-3 flex items-center justify-center gap-3 hover:bg-gray-50">
                                    <FaApple />
                                    Continue with Apple
                                </button>

                                <button className="w-full border rounded py-3 flex items-center justify-center gap-3 hover:bg-gray-50">
                                    <FaFacebook />
                                    Continue with Facebook
                                </button>

                                <button className="w-full border rounded py-3 flex items-center justify-center gap-3 hover:bg-gray-50">
                                    <FaEnvelope />
                                    Continue with Email
                                </button>
                            </div>

                            {/* Checkbox */}
                            <div className="mt-6 flex gap-3 checking">
                                <input type="checkbox" className="w-5 h-5" defaultChecked />
                                <p className="text-sm text-gray-700">
                                    Send me tips, trends, updates & offers.
                                    <br />
                                    <span className="text-gray-500">You can unsubscribe at any time.</span>
                                </p>
                            </div>
                            <hr className="my-4" />
                            {/* Terms */}
                            <p className="mt-6 text-xs text-gray-500">
                                By continuing, you confirm you are 18 or over and agree to our{" "}
                                <span className="underline cursor-pointer">Privacy Policy</span> and{" "}
                                <span className="underline cursor-pointer">Terms of Use</span>.
                            </p>
                            <hr className="my-4" />

                            {/* Create Button */}
                            <div className="mt-8 text-right">
                                <button className="bg-green-600 text-white w-370 py-3 rounded hover:bg-green-700">
                                    Create account & continue
                                </button>
                            </div>

                        </div>
                        <div className='billing p-4 rounded border border-gra-300 shadow text-gray-500'>
                            Billing Details
                        </div>
                        <div className='payment p-4 rounded border border-gra-300 shadow text-gray-500'>
                            Select Payment Method
                        </div>
                    </div>



                    {/* RIGHT SECTION */}
                    <div className='pt-8'>
                        <div className="bg-white w-1/3 p-4 rounded border border-gray-300 shadow h-fit right">
                            <h3 className="font-semibold text-lg mb-4">Order Summary</h3>

                            <div className="flex justify-between mb-3">
                                <p>Milu - Tech and App Landing...</p>
                                <p>$79.00</p>
                            </div>
                            <hr className="my-4" />
                            <div className="flex justify-between mb-3">
                                <p className="flex items-center gap-1">
                                    Handling Fee:
                                </p>
                                <p>$0.00</p>
                            </div>

                            <hr className="my-4" />

                            <div className="flex justify-between text-lg font-semibold">
                                <p>Total:</p>
                                <p>US$ 79.00</p>
                            </div>
                        </div>
                        <div className="flex items-center mt-6 text-gray-500 gap-2">
                            <span>🔒</span> Secure checkout
                        </div>
                    </div>
                </div>
            </div>


            <footer className='bg-gray-100 pt-10 text-xs w-3/4'>
                <p>© 2025 Envato Pty Ltd. Trademarks and brands are the property of their respective owners.</p>
            </footer>
        </div>
    );
}