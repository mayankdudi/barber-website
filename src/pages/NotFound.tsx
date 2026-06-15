import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";

const NotFound = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main className="flex flex-col items-center justify-center min-h-screen text-center section-padding">
      <motion.span
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-[150px] md:text-[200px] font-heading font-bold leading-none text-primary/10"
      >
        404
      </motion.span>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="font-heading text-3xl md:text-4xl font-bold -mt-8 mb-4"
      >
        Page Not Found
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="font-body text-muted-foreground max-w-md mb-8"
      >
        The page you're looking for doesn't exist or has been moved. Let's get you back on track.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Link to="/" className="btn-primary">
          Back to Home
        </Link>
      </motion.div>
    </main>
  </div>
);

export default NotFound;
