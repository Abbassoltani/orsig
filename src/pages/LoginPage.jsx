
import React from 'react'

function LoginPage() {
    return (
        <>
            <div className="admin-login-page">
                <div className="container">
                    <div className="row  justify-content-center align-items-center min-vh-100">
                        <div className="col-12 col-sm-10 col-md-7 col-lg-5 col-xl-4">
                            <div className="admin-login-card">

                                <div className="admin-login-icon">
                                    <i className="bi bi-shield-lock"></i>
                                </div>

                                <h2 className="admin-login-title">
                                    ورود مدیر
                                </h2>

                                <p className="admin-login-description">
                                    برای ورود به پنل مدیریت ORSIG اطلاعات خود را وارد کنید.
                                </p>


                                <form >
                                    <div className="mb-4">
                                        <label htmlFor="adminEmail" className='form-label'>ایمیل</label>
                                        <div className="admin-input-wrapper">
                                            <i className="bi bi-envelope"></i>
                                            <input
                                                type="email"
                                                id="adminEmail"
                                                className="form-control"
                                                placeholder="ایمیل خود را وارد کنید"
                                            />

                                        </div>
                                    </div>

                                    <div className="mb-4">
                                        <label htmlFor="adminEmail" className='form-label'>رمزعبور</label>
                                        <div className="admin-input-wrapper">
                                            <i className="bi bi-lock"></i>
                                            <input
                                                type="password"
                                                id="adminPassword"
                                                className="form-control"
                                                placeholder="رمز عبور خود را وارد کنید"
                                            />

                                        </div>
                                    </div>

                                    <button
                  type="submit"
                  className="btn admin-login-button w-100"
                >
                  ورود به پنل مدیریت
                  <i className="bi bi-arrow-left me-2"></i>
                </button>



                                </form>

                                      <div className="admin-login-footer">
                <span>ORSIG</span>
                <p>مدیریت هوشمند محصولات</p>
              </div>

                            </div>


                        </div>


                    </div>
                </div>
            </div>


        </>
    )
}

export default LoginPage
