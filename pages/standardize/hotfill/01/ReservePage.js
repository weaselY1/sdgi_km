import Error from '~/pages/_error';
import React, { Fragment, useEffect, useState  } from 'react';
import { useRouter } from 'next/router';
import styles from '~/styles/Home.module.css';
import Head from 'next/head'
import Script from 'next/script';

// Fetch data on each request เอามาใส่ props เผื่อใช้งาน
export async function getServerSideProps() {
  const res = await fetch('http://react-ssr-api.herokuapp.com/users')
  const errorCode = res.ok ? false : res.statusCode
  const json = await res.json()

  return {
    props: { errorCode, stars: json[0].id  },
  }
}


function User({ errorCode, stars, boo }) {
  if (errorCode) {
    return <Error statusCode={errorCode} />
  }

  // useState ใช้ตั้งค่า state ใน component ที่มีลักษณะ hook up เป็น function แบบนี่
  const [namea, setNamea] = useState(stars);

  // คล้ายกับ componentDidMount และ componentDidUpdate รวมกัน คือจะทำงานทุกครั้งที่ state มีการอัพเดทและเริ่ม component
  // useEffect จะทำงานเฉพาะฝั่ง client ดั่งจะเห็นได้จาก log ที่เรียกอ่านตัวแปร window ซึ่งจะแสดงได้แค่บน client
  // ถ้า code ใน component hook func ปกติจะ run บนทั้ง server และ client ทำให้บางอย่าง error เช่น window parameter
  // โดยการ run ฝั่ง server นั้นจะ run เฉพาะ initial load page เนืองจาก react เป็น SPA
  useEffect(() => {
    // console.log(window.param1);
    document.title = `${namea}`;
  });

  // function upup() {
  //   setNamea(count + 1)
  // }

  const router = useRouter();
  // console.log(router);

  // // ใช้ query GET param ได้เช่น http://localhost:3000/user?name=abc หรือ query พวก dynamic URL เช่น [name].js หรือ folder เช่น [name]
  // console.log(router.query);
  // function back() {
  //   // เป็น navigator page คล้ายกับ component Link ใน next/link แต่ของ Link นั้นทำงานกับ href
  //   router.push('/')
  // }

  return (
    <div className={styles.container}>
          <Head>
          <title>Create Next App</title>
            <link rel="icon" href="/favicon.ico" />
          </Head>
          <Script
              src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.6.0/jquery.min.js"
              strategy="afterInteractive"
          />
          <link rel="canonical" href="https://getbootstrap.com/docs/5.1/examples/features/" />
          <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.3.1/css/bootstrap.min.css" integrity="sha384-ggOyR0iXCbMQv3Xipma34MD+dH/1fQ784/j6cY/iJTQUOhcWr7x9JvoRxT2MZw1T" crossOrigin="anonymous" />
          <Script
              src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.6.0/jquery.min.js"
              strategy="afterInteractive"
          />
          <Script
              src="https://cdn.jsdelivr.net/npm/bootstrap@4.5.3/dist/js/bootstrap.bundle.min.js"
              integrity="sha384-ho+j7jyWK8fNQe+A12Hb8AhRq26LrZ/JpcUGGOn+Y7RsweNrtN/tE3MoK7ZeZDyx"
              crossOrigin="anonymous"
              strategy="afterInteractive"
          />

                  <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
                  <symbol id="bootstrap" viewBox="0 0 118 94">
                  <title>Bootstrap</title>
                  <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M24.509 0c-6.733 0-11.715 5.893-11.492 12.284.214 6.14-.064 14.092-2.066 20.577C8.943 39.365 5.547 43.485 0 44.014v5.972c5.547.529 8.943 4.649 10.951 11.153 2.002 6.485 2.28 14.437 2.066 20.577C12.794 88.106 17.776 94 24.51 94H93.5c6.733 0 11.714-5.893 11.491-12.284-.214-6.14.064-14.092 2.066-20.577 2.009-6.504 5.396-10.624 10.943-11.153v-5.972c-5.547-.529-8.934-4.649-10.943-11.153-2.002-6.484-2.28-14.437-2.066-20.577C105.214 5.894 100.233 0 93.5 0H24.508zM80 57.863C80 66.663 73.436 72 62.543 72H44a2 2 0 01-2-2V24a2 2 0 012-2h18.437c9.083 0 15.044 4.92 15.044 12.474 0 5.302-4.01 10.049-9.119 10.88v.277C75.317 46.394 80 51.21 80 57.863zM60.521 28.34H49.948v14.934h8.905c6.884 0 10.68-2.772 10.68-7.727 0-4.643-3.264-7.207-9.012-7.207zM49.948 49.2v16.458H60.91c7.167 0 10.964-2.876 10.964-8.281 0-5.406-3.903-8.178-11.425-8.178H49.948z"
                  />
                  </symbol>
                  {/* Other symbols */}
                  </svg>

                  <main>
                      <h1 className="visually-hidden">Features examples</h1>

                      <div className="container px-4 py-5" id="featured-3">

                          <h2 className="pb-2 border-bottom">Columns with icons</h2>

                          <div className="row g-4 py-5 row-cols-1 row-cols-lg-3">
                              <div className="feature col">
                                    <div className="feature-icon bg-primary bg-gradient">
                                        <svg className="bi" width="1em" height="1em">
                                            <use xlinkHref="#collection" />
                                        </svg>
                                    </div>
                                    <h2>Featured title</h2>
                                    <p>
                                      Paragraph of text beneath the heading to explain the heading.
                                      We'll add onto it with another sentence and probably just keep
                                      going until we run out of words.
                                    </p>
                                    <a href="#" className="icon-link">
                                        Call to action
                                        <svg className="bi" width="1em" height="1em">
                                            <use xlinkHref="#chevron-right" />
                                        </svg>
                                    </a>
                              </div>
                              <div className="feature col">
                                  <div className="feature-icon bg-primary bg-gradient">
                                      <svg className="bi" width="1em" height="1em">
                                          <use xlinkHref="#people-circle" />
                                      </svg>
                                  </div>
                                  <h2>Featured title</h2>
                                  <p>
                                    Paragraph of text beneath the heading to explain the heading.
                                    We'll add onto it with another sentence and probably just keep
                                    going until we run out of words.
                                  </p>
                                  <a href="#" className="icon-link">
                                      Call to action
                                      <svg className="bi" width="1em" height="1em">
                                          <use xlinkHref="#chevron-right" />
                                      </svg>
                                  </a>
                              </div>
                              <div className="feature col">
                                    <div className="feature-icon bg-primary bg-gradient">
                                        <svg className="bi" width="1em" height="1em">
                                            <use xlinkHref="#toggles2" />
                                        </svg>
                                    </div>
                                    <h2>Featured title</h2>
                                    <p>
                                      Paragraph of text beneath the heading to explain the heading.
                                      We'll add onto it with another sentence and probably just keep
                                      going until we run out of words.
                                    </p>
                                    <a href="#" className="icon-link">
                                        Call to action
                                        <svg className="bi" width="1em" height="1em">
                                            <use xlinkHref="#chevron-right" />
                                        </svg>
                                    </a>
                              </div>
                          </div>

                      </div>

                      <div className="b-example-divider"></div>

                      <div className="container px-4 py-5" id="hanging-icons">
                            <h2 className="pb-2 border-bottom">Hanging icons</h2>
                            <div className="row g-4 py-5 row-cols-1 row-cols-lg-3">

                                  <div className="col d-flex align-items-start">
                                      <div className="icon-square bg-light text-dark flex-shrink-0 me-3">
                                          <svg className="bi" width="1em" height="1em">
                                              <use xlinkHref="#toggles2" />
                                          </svg>
                                      </div>
                                      <div>
                                            <h2>Featured title</h2>
                                            <p>
                                              Paragraph of text beneath the heading to explain the heading.
                                              We'll add onto it with another sentence and probably just keep
                                              going until we run out of words.
                                            </p>
                                            <a href="#" className="btn btn-primary">
                                                Primary button
                                            </a>
                                      </div>
                                  </div>
                                  <div className="col d-flex align-items-start">
                                        <div className="icon-square bg-light text-dark flex-shrink-0 me-3">
                                              <svg className="bi" width="1em" height="1em">
                                                  <use xlinkHref="#cpu-fill" />
                                              </svg>
                                        </div>
                                        <div>
                                              <h2>Featured title</h2>
                                              <p>
                                                Paragraph of text beneath the heading to explain the heading.
                                                We'll add onto it with another sentence and probably just keep
                                                going until we run out of words.
                                              </p>
                                              <a href="#" className="btn btn-primary">
                                                Primary button
                                              </a>
                                        </div>
                                  </div>
                                  <div className="col d-flex align-items-start">
                                          <div className="icon-square bg-light text-dark flex-shrink-0 me-3">
                                                <svg className="bi" width="1em" height="1em">
                                                  <use xlinkHref="#tools" />
                                                </svg>
                                          </div>
                                          <div>
                                                  <h2>Featured title</h2>
                                                  <p>
                                                    Paragraph of text beneath the heading to explain the heading.
                                                    We'll add onto it with another sentence and probably just keep
                                                    going until we run out of words.
                                                  </p>
                                                  <a href="#" className="btn btn-primary">
                                                    Primary button
                                                  </a>
                                          </div>
                                  </div>
                            </div>
                      </div>

                      <div className="b-example-divider"></div>

                      <div className="container px-4 py-5" id="custom-cards">
                          <h2 className="pb-2 border-bottom">Custom cards</h2>

                          <div class="row row-cols-1 row-cols-lg-3 align-items-stretch g-4 py-5">

                                <div className="col">
                                    <div className="card card-cover h-100 overflow-hidden text-white bg-dark rounded-5 shadow-lg" style={{ backgroundImage: "url('unsplash-photo-1.jpg')" }} >
                                          <div className="d-flex flex-column h-100 p-5 pb-3 text-white text-shadow-1">
                                                <h2 className="pt-5 mt-5 mb-4 display-6 lh-1 fw-bold">Short title, long jacket</h2>
                                                <ul className="d-flex list-unstyled mt-auto">
                                                      <li className="me-auto">
                                                        <img src="https://github.com/twbs.png" alt="Bootstrap" width="32" height="32" className="rounded-circle border border-white" />
                                                      </li>
                                                      <li className="d-flex align-items-center me-3">
                                                          <svg className="bi me-2" width="1em" height="1em">
                                                            <use xlinkHref="#geo-fill" />
                                                          </svg>
                                                          <small>Earth</small>
                                                      </li>
                                                      <li className="d-flex align-items-center">
                                                          <svg className="bi me-2" width="1em" height="1em">
                                                            <use xlinkHref="#calendar3" />
                                                          </svg>
                                                          <small>3d</small>
                                                      </li>
                                                </ul>
                                          </div>
                                    </div>
                                </div>

                                <div className="col">
                                      <div className="card card-cover h-100 overflow-hidden text-white bg-dark rounded-5 shadow-lg" style={{ backgroundImage: "url('unsplash-photo-2.jpg')" }} >
                                          <div className="d-flex flex-column h-100 p-5 pb-3 text-white text-shadow-1">
                                                <h2 className="pt-5 mt-5 mb-4 display-6 lh-1 fw-bold">
                                                  Much longer title that wraps to multiple lines
                                                </h2>
                                                <ul className="d-flex list-unstyled mt-auto">
                                                      <li className="me-auto">
                                                          <img src="https://github.com/twbs.png" alt="Bootstrap" width="32" height="32" className="rounded-circle border border-white" />
                                                      </li>
                                                      <li className="d-flex align-items-center me-3">
                                                          <svg className="bi me-2" width="1em" height="1em">
                                                            <use xlinkHref="#geo-fill" />
                                                          </svg>
                                                          <small>Pakistan</small>
                                                      </li>
                                                      <li className="d-flex align-items-center">
                                                          <svg className="bi me-2" width="1em" height="1em">
                                                            <use xlinkHref="#calendar3" />
                                                          </svg>
                                                          <small>4d</small>
                                                      </li>
                                                </ul>
                                          </div>
                                      </div>
                                </div>

                                <div className="col">
                                        <div className="card card-cover h-100 overflow-hidden text-white bg-dark rounded-5 shadow-lg" style={{ backgroundImage: "url('unsplash-photo-3.jpg')" }} >
                                            <div className="d-flex flex-column h-100 p-5 pb-3 text-shadow-1">
                                                    <h2 className="pt-5 mt-5 mb-4 display-6 lh-1 fw-bold">
                                                      Another longer title belongs here
                                                    </h2>
                                                    <ul className="d-flex list-unstyled mt-auto">
                                                          <li className="me-auto">
                                                            <img
                                                              src="https://github.com/twbs.png"
                                                              alt="Bootstrap"
                                                              width="32"
                                                              height="32"
                                                              className="rounded-circle border border-white"
                                                            />
                                                          </li>
                                                          <li className="d-flex align-items-center me-3">
                                                            <svg className="bi me-2" width="1em" height="1em">
                                                              <use xlinkHref="#geo-fill" />
                                                            </svg>
                                                            <small>California</small>
                                                          </li>
                                                          <li className="d-flex align-items-center">
                                                            <svg className="bi me-2" width="1em" height="1em">
                                                              <use xlinkHref="#calendar3" />
                                                            </svg>
                                                            <small>5d</small>
                                                          </li>
                                                    </ul>
                                            </div>
                                      </div>
                                </div>

                          </div>
                      </div>

                      <div className="b-example-divider"></div>

                      <div className="container px-4 py-5" id="icon-grid">
                      <h2 className="pb-2 border-bottom">Icon grid</h2>

                      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4 py-5">
                            <div className="col d-flex align-items-start">
                                  <svg className="bi text-muted flex-shrink-0 me-3" width="1.75em" height="1.75em">
                                        <use xlinkHref="#bootstrap" />
                                  </svg>
                                  <div>
                                        <h4 className="fw-bold mb-0">Featured title</h4>
                                        <p>Paragraph of text beneath the heading to explain the heading.</p>
                                  </div>
                            </div>

                            <div className="col d-flex align-items-start">
                                  <svg className="bi text-muted flex-shrink-0 me-3" width="1.75em" height="1.75em">
                                        <use xlinkHref="#cpu-fill" />
                                  </svg>
                                  <div>
                                        <h4 className="fw-bold mb-0">Featured title</h4>
                                        <p>Paragraph of text beneath the heading to explain the heading.</p>
                                  </div>
                            </div>

                            <div className="col d-flex align-items-start">
                                  <svg className="bi text-muted flex-shrink-0 me-3" width="1.75em" height="1.75em">
                                        <use xlinkHref="#calendar3" />
                                  </svg>
                                  <div>
                                        <h4 className="fw-bold mb-0">Featured title</h4>
                                        <p>Paragraph of text beneath the heading to explain the heading.</p>
                                  </div>
                            </div>

                            <div className="col d-flex align-items-start">
                                  <svg className="bi text-muted flex-shrink-0 me-3" width="1.75em" height="1.75em">
                                        <use xlinkHref="#home" />
                                  </svg>
                                  <div>
                                        <h4 className="fw-bold mb-0">Featured title</h4>
                                        <p>Paragraph of text beneath the heading to explain the heading.</p>
                                  </div>
                            </div>

                            <div className="col d-flex align-items-start">
                                  <svg className="bi text-muted flex-shrink-0 me-3" width="1.75em" height="1.75em">
                                        <use xlinkHref="#speedometer2" />
                                  </svg>
                                  <div>
                                        <h4 className="fw-bold mb-0">Featured title</h4>
                                        <p>Paragraph of text beneath the heading to explain the heading.</p>
                                  </div>
                            </div>

                            <div className="col d-flex align-items-start">
                                  <svg className="bi text-muted flex-shrink-0 me-3" width="1.75em" height="1.75em">
                                        <use xlinkHref="#toggles2" />
                                  </svg>
                                  <div>
                                        <h4 className="fw-bold mb-0">Featured title</h4>
                                        <p>Paragraph of text beneath the heading to explain the heading.</p>
                                  </div>
                            </div>

                            <div className="col d-flex align-items-start">
                                  <svg className="bi text-muted flex-shrink-0 me-3" width="1.75em" height="1.75em">
                                        <use xlinkHref="#geo-fill" />
                                  </svg>
                                  <div>
                                        <h4 className="fw-bold mb-0">Featured title</h4>
                                        <p>Paragraph of text beneath the heading to explain the heading.</p>
                                  </div>
                            </div>

                            <div className="col d-flex align-items-start">
                                  <svg className="bi text-muted flex-shrink-0 me-3" width="1.75em" height="1.75em">
                                        <use xlinkHref="#tools" />
                                  </svg>
                                  <div>
                                        <h4 className="fw-bold mb-0">Featured title</h4>
                                        <p>Paragraph of text beneath the heading to explain the heading.</p>
                                  </div>
                            </div>
                      </div>
                    </div>

                  </main>

          <footer className={styles.footer}>

          </footer>
    </div>
  )
};


export default User;
