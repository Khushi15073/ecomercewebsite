import React from "react";

const Footer = () => {
  return (
    <div>
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-30 text-sm ">
        <div>
          <p className="text-2xl">FashionForever</p>
          <p className="w-full md:w-2/3 text-gray-600">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>
        </div>
        <div>
            <p className="text-xl font-medium mb-5">Get In Touch</p>
            <ul className="flex flex-col gap-1 text-gray-600">
                <li>+91 8959552507</li>
                <li>fashionforever@gmail.com</li>
            </ul>
        </div>
      </div>
      <div>
        <hr/>
        <p className="py-5 text-sm text-center">Copyright 2026@ fashionforever - All Right Reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
