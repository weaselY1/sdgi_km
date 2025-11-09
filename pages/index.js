import Head from 'next/head'
import React, {useEffect, useCallback, useState} from 'react';
import Link from 'next/link'
import {useDropzone} from 'react-dropzone'
import openSocket from 'socket.io-client';
import Script from 'next/script';
import User from './user/index'

import styles from '../styles/Home.module.css';
// จะส่ง props ข้าม page ได้ไม่สะดวกเหมือน ReactJS
// อาจจะใช้พวก data layer ของ google tag manager ช่วยในการเก็บข้อมูลในการทำงานระหว่างเพจก็ได้

const items = [
  {
    id: 1,
    title: "วิธีปฏิบัติการ Hot-Fill มะขามกระปุกฟ้า",
    description: "ลำดับ ขั้นตอน มาตรฐานการทำงาน และข้อควรระวัง",
    link: "/user"
  },
  {
    id: 2,
    title: "วิธีปฏิบัติการ Hot-Fill ซอสพริกศรีราชาสูตร1 280G",
    description: "ลำดับ ขั้นตอน มาตรฐานการทำงาน และข้อควรระวัง",
    link: "/wi/3SRCSH01XAB0245M.pdf"
  },
  {
    id: 3,
    title: "วิธีปฏิบัติการ Hot-Fill รสเนื้อเวียตนาม16oz",
    description: "ลำดับ ขั้นตอน มาตรฐานการทำงาน และข้อควรระวัง",
    link: "/wi/3SRCSH01XAB0245M.pdf"
  },
  {
    id: 4,
    title: "วิธีปฏิบัติการ Hot-Fill รสเนื้อขวด 16OZ ฝาขาว",
    description: "ลำดับ ขั้นตอน มาตรฐานการทำงาน และข้อควรระวัง",
    link: "/wi/3SRCSH01XAB0245M.pdf"
  },
  {
    id: 5,
    title: "วิธีปฏิบัติการ Hot-Fill น้ำปรุงผัดไทย 935g(ขวดPETฝาเหลืองซิป)",
    description: "ลำดับ ขั้นตอน มาตรฐานการทำงาน และข้อควรระวัง",
    link: "/wi/3SRCSH01XAB0245M.pdf"
  },
];

export default function Home() {

    const [searchTerm, setSearchTerm] = useState("");
    // Filter items based on search input
    const filteredItems = items.filter(item =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    useEffect(() => {
        /*
        fetch("http://servertest0.herokuapp.com/tool", { method: 'POST' })
        .then(function(res) {
             return res.json();
         }).then(function( json ) {
             console.log( json );
         }).catch(function(error) {
             console.log(error);
         });
        */

        const socket = openSocket('http://localhost:8080');
        console.log(socket);
        socket.on('posts', data => {
          if (data.action === 'create') {
            console.log(data.post);
          } else if (data.action === 'update') {
            console.log(data.post);
          } else if (data.action === 'delete') {
            console.log(data.post);
          }
        });

    });

    const onDrop = useCallback(acceptedFiles => {
      console.log(acceptedFiles);
    }, [])

    const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  return (
    <div className={styles.container}>
          <Head>
          <title>NRF Wisdom</title>
            <link rel="icon" href="/favicon.ico" />
          </Head>
          <link rel="stylesheet" href="/bootstrap.min.css"  />
          <Script
              src="/jquery.min.js"
              strategy="afterInteractive"
          />
          <Script
              src="/bootstrap.bundle.min.js"
              integrity="sha384-ho+j7jyWK8fNQe+A12Hb8AhRq26LrZ/JpcUGGOn+Y7RsweNrtN/tE3MoK7ZeZDyx"
              crossOrigin="anonymous"
              strategy="afterInteractive"
          />

                  <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
                  <symbol id="bootstrap" viewBox="0 0 118 94">
                  <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M24.509 0c-6.733 0-11.715 5.893-11.492 12.284.214 6.14-.064 14.092-2.066 20.577C8.943 39.365 5.547 43.485 0 44.014v5.972c5.547.529 8.943 4.649 10.951 11.153 2.002 6.485 2.28 14.437 2.066 20.577C12.794 88.106 17.776 94 24.51 94H93.5c6.733 0 11.714-5.893 11.491-12.284-.214-6.14.064-14.092 2.066-20.577 2.009-6.504 5.396-10.624 10.943-11.153v-5.972c-5.547-.529-8.934-4.649-10.943-11.153-2.002-6.484-2.28-14.437-2.066-20.577C105.214 5.894 100.233 0 93.5 0H24.508zM80 57.863C80 66.663 73.436 72 62.543 72H44a2 2 0 01-2-2V24a2 2 0 012-2h18.437c9.083 0 15.044 4.92 15.044 12.474 0 5.302-4.01 10.049-9.119 10.88v.277C75.317 46.394 80 51.21 80 57.863zM60.521 28.34H49.948v14.934h8.905c6.884 0 10.68-2.772 10.68-7.727 0-4.643-3.264-7.207-9.012-7.207zM49.948 49.2v16.458H60.91c7.167 0 10.964-2.876 10.964-8.281 0-5.406-3.903-8.178-11.425-8.178H49.948z"
                  />
                  </symbol>
                  {/* Other symbols */}
                  </svg>

                  <main>

                      <div className="container px-4 py-5" id="featured-3">

                          <h2 className="pb-2 border-bottom">Morakot Manufacturing Exellence</h2>

                          <div className="row g-4 py-5 row-cols-1 row-cols-lg-3">
                              <div className="feature col">
                                    <div className="feature-icon bg-primary bg-gradient">
                                        <svg className="bi" width="1em" height="1em">
                                            <use xlinkHref="#collection" />
                                        </svg>
                                    </div>
                                    <Link href="/standardize">
                                      <a>
                                          <h2 style={{ color: 'black' }}>Standardization</h2>
                                          <p style={{ color: 'black' }}>
                                            เพื่อสร้างมาตรฐานการผลิตที่มีคุณภาพ ถ่ายทอดความรู้ขั้นตอนการปฏิบัติงานที่ถูกต้อง เพื่อนำไปใช้เผยแพร่ ถ่ายทอด ติดตามการปฏิบัติงานให้ถูกต้องเหมาะสม
                                          </p>
                                      </a>
                                    </Link>
                              </div>

                              <div className="feature col">
                                    <div className="feature-icon bg-primary bg-gradient">
                                        <svg className="bi" width="1em" height="1em">
                                            <use xlinkHref="#toggles2" />
                                        </svg>
                                    </div>
                                    <Link href="/Kaizen">
                                        <a>
                                          <h2 style={{ color: 'black' }}>Kaizen</h2>
                                          <p style={{ color: 'black' }}>
                                            แนวทางการพัฒนาองค์กรอย่างต่อเนื่อง ผ่านหัวข้อการปรับปรุงกระบวนการ ลดความสูญเปล่าในการทำงาน ลดต้นทุนการผลิต เพิ่มความสามารถในการแข่งขัน ที่สอดคล้องกับยุทธศาสตร์ขององค์กร
                                          </p>
                                        </a>
                                  </Link>
                              </div>
                          </div>

                      </div>

                      <div className="b-example-divider"></div>

                      <div className="container px-4 py-5" id="hanging-icons">
                            <h2 className="pb-2 border-bottom">Organization Development</h2>
                            <div className="row g-4 py-5 row-cols-1 row-cols-lg-3">

                                  <div className="feature col">
                                      <div className="icon-square bg-primary bg-gradient text-dark flex-shrink-0 me-3">
                                          <svg className="bi" width="1em" height="1em">
                                              <use xlinkHref="#toggles2" />
                                          </svg>
                                      </div>
                                      <div>
                                            <Link href="/flange">
                                              <a>
                                                <h2 style={{ color: 'black' }}>Flange Management</h2>
                                                <p style={{ color: 'black' }}>
                                                  ประวัติ บันทึกข้อมูล หน้าแปลน และปะเก็น
                                                </p>
                                              </a>
                                            </Link>

                                      </div>
                                  </div>
                                  <div className="feature col">
                                        <div className="icon-square bg-primary bg-gradient text-dark flex-shrink-0 me-3">
                                              <svg className="bi" width="1em" height="1em">
                                                  <use xlinkHref="#cpu-fill" />
                                              </svg>
                                        </div>
                                        <div>
                                              <Link href="/OnePager">
                                                <a>
                                                  <h2 style={{ color: 'black' }}>One Page Knowledge</h2>
                                                  <p style={{ color: 'black' }}>
                                                    สื่อการเผยแพร่ความรู้ภายในองค์กร ในรูปแบบสื่อแผ่นเดียว เป็นเครื่องมือหนึ่งในการนำไปพัฒนาการถ่ายทอด แลกเปลี่ยนองค์ความรู้ภายในองค์กร
                                                  </p>
                                              </a>
                                            </Link>
                                        </div>
                                  </div>

                            </div>
                      </div>






                  </main>

          <footer className={styles.footer}>

          </footer>
    </div>
  )
}
