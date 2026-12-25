'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UpIcon } from '@/components/site/Icons';
import { useTheme } from 'next-themes';

const BackToTopButton = () => {
	const [isVisible, setIsVisible] = useState(false);
	const { resolvedTheme } = useTheme();

	// Precompute classes once (no re-render jitter)
	const baseStyles =
		"fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 size-12 chamfer flex items-center justify-center backdrop-blur-sm transition-colors duration-300 hover:shadow-lg hover:shadow-primary/20";

	const themeBg = resolvedTheme === "dark" ? "bg-foreground/5" : "bg-black/5";
	const themeBorder = resolvedTheme === "dark" ? "border-foreground/20" : "border-black/20";
	const iconColor = resolvedTheme === "dark" ? "text-muted-foreground" : "text-black/60";

	useEffect(() => {
		const handleScroll = () => {
			setIsVisible(window.scrollY > 300);
		};

		window.addEventListener('scroll', handleScroll, { passive: true });
		handleScroll();

		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	};

	return (
		<AnimatePresence>
			{isVisible && (
				<motion.button
					initial={{ opacity: 0, scale: 0.7, y: 20 }}
					animate={{ opacity: 1, scale: 1, y: 0 }}
					exit={{ opacity: 0, scale: 0.7, y: 20 }}
					transition={{
						duration: 0.35,
						ease: [0.16, 1, 0.3, 1], // smoother, iOS-like easing
					}}
					whileTap={{ scale: 0.94 }}
					type="button"
					aria-label="Back to top"
					onClick={scrollToTop}
					className={`${baseStyles} ${themeBg} ${themeBorder} hover:bg-primary/20 hover:border-primary/40`}
				>
					<UpIcon
						size={20}
						className={`${iconColor} transition-colors hover:text-primary`}
					/>
				</motion.button>
			)}
		</AnimatePresence>
	);
};

export default BackToTopButton;
