import Head from 'next/head'
import React, {useEffect, useCallback, useState} from 'react';
import Link from 'next/link'
import {useDropzone} from 'react-dropzone'
import openSocket from 'socket.io-client';
import Script from 'next/script';

import styles from '~/styles/Home.module.css';
// จะส่ง props ข้าม page ได้ไม่สะดวกเหมือน ReactJS
// อาจจะใช้พวก data layer ของ google tag manager ช่วยในการเก็บข้อมูลในการทำงานระหว่างเพจก็ได้

const items = [
  {
    id: 1,
    title: "วิธีปฏิบัติงานล้างเปลี่ยนงานเครื่องบรรจุซอง R1, R2, R3 \"P4 Line A\"",
    description: "ลำดับ ขั้นตอน มาตรฐานการทำงาน และข้อควรระวัง",
    link: "/wi/PouchFill_Changeover.pdf"
  },
  {
    id: 2,
    title: "วิธีปฏิบัติงานบรรจุน้ำจิ้มไก่ 3NSCSM01SMR500MQ \"P4 Hot-Fill\"",
    description: "ลำดับ ขั้นตอน มาตรฐานการทำงาน และข้อควรระวัง",
    link: "/wi/3NSCSM01SMR500MQ.pdf"
  },
  {
    id: 3,
    title: "วิธีปฏิบัติงานบรรจุน้ำจิ้มไก่ 3LSCSM01SMR500MQ \"P4 Hot-Fill\"",
    description: "ลำดับ ขั้นตอน มาตรฐานการทำงาน และข้อควรระวัง",
    link: "/wi/3LSCSM01SMR500MQ.pdf"
  },
  {
    id: 4,
    title: "วิธีปฏิบัติงาน Hot-Fill รสเนื้อขวด 16OZ ฝาขาว",
    description: "ลำดับ ขั้นตอน มาตรฐานการทำงาน และข้อควรระวัง",
    link: "/wi/3SRCSH01XAB0245M.pdf"
  },
  {
    id: 5,
    title: "วิธีปฏิบัติงาน Hot-Fill น้ำปรุงผัดไทย 935g(ขวดPETฝาเหลืองซิป)",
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
      <title>Morakot Wisdom</title>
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

      <div className="container d-flex flex-column flex-grow-1 align-content-start">

            <div id="myCarousel" className="carousel slide" data-ride="carousel">
                  <div className="carousel-inner h_500p" role="listbox">
                      <div className="carousel-item h-100 active">
                        <img className="third-slide w-100 pt-50 tsl-y50per" src="/nrfmain.png" />
                        <div className="container">
                          <div className="carousel-caption">
                          </div>
                        </div>
                      </div>
                  </div>
            </div>


            <main role="main" className="container px-lg-5">

                  <div className="d-flex align-items-center p-3 my-3 text-white-50 bg-purple rounded shadow-sm">
                    <div className="text-body">
                      <h6 className="mb-1 font_smdev_16 text-body">Operation Standardization</h6>
                    </div>
                  </div>

                  <div_upper className="my-3 p-3 bg-white rounded shadow-sm">

                    <input
                        type="text"
                        placeholder="Search..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        style={{ marginBottom: "20px", padding: "10px", width: "100%" }}
                    />

                    <div>
                        {filteredItems.slice(0, 3).map((item) => (
                            <a key={item.id} className="media text-muted" href={item.link} target="_blank" rel="noopener noreferrer">
                              <svg
                                className="bd-placeholder-img mt-4 mr-2 rounded"
                                width="50"
                                height="50"
                                xmlns="http://www.w3.org/2000/svg"
                                preserveAspectRatio="xMidYMid slice"
                                focusable="false"
                                role="img"
                                aria-label="Placeholder"
                              >
                                <rect width="100%" height="100%" fill="#007bff"></rect>
                                <text x="50%" y="40%" fill="white" dx="-0.6rem" dy="0.5rem" fontSize="1.2rem" fontWeight="bold" fontFamily='lucida grande'>P4</text>
                              </svg>
                              <p className="media-body pb-5 mt-4 mb-0 small lh-125 border-bottom border-gray">
                                <strong className="d-block text-gray-dark">{item.title}</strong>
                                {item.description}
                              </p>
                            </a>
                        ))}
                        {filteredItems.length === 0 && <p>No results found</p>}
                    </div>


                  </div_upper>


            </main>

      </div>

      <footer className={styles.footer}>

      </footer>
    </div>
  )
}
