import { motion } from "framer-motion"; // eslint-disable-line no-unused-vars

const FadeInBottom = ({ children, delay = 0 }) => {
    const variants = {
        hidden: { y: 40, opacity: 0, filter: "blur(6px)" },
        visible: {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            transition: { delay, duration: 0.8, ease: "easeOut" },
        },
    };

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={variants}
        >
            {children}
        </motion.div>
    );
};

export default FadeInBottom;
