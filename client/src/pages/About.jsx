import CallToAction from "../components/CallToAction";

export default function About() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-2xl mx-auto p-3 text-center">
        <div>
          <h1 className="text-3xl font font-semibold text-center my-7">
            About Lets's Blog
          </h1>
          <div className="text-md text-gray-500 flex flex-col gap-6">
            <p>
              Welcome to Let's Blog! This is my personal place on the internet
              to share my thoughts, ideas, and experiences with the world.
              Whether it's about technology, problem-solving or simply creative
              reflections, this blog is a way of expressing and connecting to
              each other. I want it to be a platform to share not only for
              myself, but also for anyone who is curious about learning and
              sharing knowledge. Think of it as a growing collection or
              repository of ideas, stories, and insights.
            </p>

            <p>
              You can find a post, tutorial, or article every week on a variety
              of topics. This could include topics about web development,
              software engineering, or programming languages and also about
              using new tools and technology. Learning is a continual journey
              and through this space, I simply want to share my thoughts about
              that process. So, come back often; I hope it is always growing,
              and there is always something new to try and talk about here.
            </p>

            <p>
              I also hope that this is more than simply a one-way conversation.
              Please feel free to leave your thoughts in the comments section or
              within the conversation with your fellow readers. Feel free to
              like, reply to, and start conversations with others so that we can
              all learn from sharing our stories and knowledge
            </p>
          </div>
        </div>
        <div className="mt-10">
          <CallToAction />
        </div>
      </div>
    </div>
  );
}
