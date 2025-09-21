import { Button } from "flowbite-react";

export default function CallToAction() {
  return (
    <div className="flex border border-teal-500 p-3 justify-center items-center rounded-tl-3xl rounded-br-3xl flex-col sm:flex-row text-center">
      <div className="flex-1 justify-center flex flex-col">
        <h2 className="text-2xl">
          Want to learn HTML, CSS and JavaScript in a fun and engaging way and
          that from GOOGLE?
        </h2>
        <p className="text-gray-500 my-2">
          Check out web.dev a website created by Google that provides guides,
          tutorials, and best practices for building modern, fast, and
          accessible web experiences.
        </p>
        <a href="https://web.dev/" target="_blank" rel="noopener noreferrer">
          <Button
            gradientDuoTone="purpleToPink"
            className="rounded-tl-xl rounded-bl-none rounded-br-xl w-full"
          >
            Visit web.dev now!!
          </Button>
        </a>
      </div>
      <div className="flex-1 p-7">
        {/* <img src='https://media.geeksforgeeks.org/wp-content/cdn-uploads/20221114110410/Top-10-JavaScript-Project-Ideas-For-Beginners-2023.png' /> */}
        <img src='https://web.dev/static/images/home-blue_960.png' />
      </div>
    </div>
  );
}
