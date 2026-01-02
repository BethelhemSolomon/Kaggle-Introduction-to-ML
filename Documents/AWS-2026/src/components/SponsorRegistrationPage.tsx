"use client";

import React, { useEffect, useState } from 'react';
import { Star, Crown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const tiers = [
	{
		id: 'bronze',
		name: 'Bronze',
		price: '$1,000',
		benefits: ['Logo on website', 'Social media mention', '1 complimentary pass'],
		color: 'bg-amber-100 text-amber-800',
	},
	{
		id: 'silver',
		name: 'Silver',
		price: '$3,000',
		benefits: ['All Bronze benefits', 'Promo table in exhibition', '2 complimentary passes'],
		color: 'bg-slate-100 text-slate-800',
	},
	{
		id: 'gold',
		name: 'Gold',
		price: '$6,000',
		benefits: ['All Silver benefits', 'Speaking slot (3 mins)', 'Logo on printed materials'],
		color: 'bg-yellow-50 text-yellow-800',
	},
	{
		id: 'platinum',
		name: 'Platinum',
		price: '$12,000',
		benefits: ['All Gold benefits', 'Premium booth placement', 'Exclusive networking session'],
		color: 'bg-purple-50 text-purple-800',
	},
];

export function SponsorRegistrationPage() {
	const [selectedTier, setSelectedTier] = useState<string>('gold');

	useEffect(() => {
		if (!tiers.some((t) => t.id === selectedTier)) setSelectedTier('gold');
	}, []);

	const handleSelectTier = (id: string) => {
		setSelectedTier(id);
		const el = document.getElementById('register-form');
		if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
	};

	return (
		<div className="min-h-screen py-16">
			<div className="container mx-auto px-4">
				<div className="max-w-4xl mx-auto text-center mb-10">
					<h1 className="mb-4 text-3xl md:text-4xl font-bold gradient-text">Sponsor Registration</h1>
					<p className="text-muted-foreground">Partner with us to increase your visibility and engage with conference delegates. Choose a sponsorship tier below and complete the registration form.</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
					{tiers.map((t) => {
						const isSelected = selectedTier === t.id;
						const baseClasses = 'relative cursor-pointer transform-gpu transition-all duration-300 rounded-lg overflow-visible';
						const hoverClasses = isSelected ? 'scale-[1.03]' : 'hover:scale-[1.03] hover:shadow-lg hover:z-10';

						return (
							<div
								key={t.id}
								className={`${baseClasses} ${hoverClasses}`}
								onClick={() => handleSelectTier(t.id)}
								onKeyDown={(e) => e.key === 'Enter' && handleSelectTier(t.id)}
								role="button"
								tabIndex={0}
								aria-pressed={isSelected}
							>
								{/* Badge overlapping top border */}
								<div className="absolute -top-10 left-1/2 -translate-x-1/2">
									<div className="w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center shadow-md bg-white overflow-visible">
										{(() => {
											const badgeMap: Record<string, string> = {
												gold: '/badges/brand-gold.svg',
												silver: '/badges/brand-silver.svg',
												platinum: '/badges/brand-platinum.svg',
												bronze: '/badges/brand-bronze.svg',
											};
											const src = badgeMap[t.id] || `/badges/${t.id}.svg`;
											return (
												<img
													src={src}
													alt={`${t.name} badge`}
													className="w-full h-full object-cover rounded-full"
													decoding="async"
													loading="lazy"
												/>
											);
										})()}
									</div>
								</div>

								<Card className={`h-full pt-12 rounded-lg ${isSelected ? 'border-2 border-gray-800' : 'border border-border'}`}>
									<CardHeader>
										<div className="flex items-center justify-between w-full">
											<div>
												<div className="flex items-center gap-3">
													<h3 className="text-lg font-semibold">{t.name}</h3>
													<Badge variant="secondary">{t.price}</Badge>
												</div>
												{t.id === 'gold' && (
													<div className="mt-1 inline-flex items-center rounded-full bg-yellow-50 px-2 py-0.5 text-xs font-medium text-yellow-800">
														<Star className="h-3 w-3 mr-1 text-yellow-700" /> Most Popular
													</div>
												)}
											</div>

											<div className="text-sm text-muted-foreground">{isSelected ? 'Selected' : 'Tap to select'}</div>
										</div>
									</CardHeader>
									<CardContent>
										<ul className="mb-4 list-disc list-inside text-sm text-muted-foreground">
											{t.benefits.map((b, i) => (
												<li key={i}>{b}</li>
											))}
										</ul>
										<div className="flex items-center justify-between">
											<div className="text-sm text-muted-foreground">Click to choose this tier</div>
											<Button onClick={(e) => { e.stopPropagation(); handleSelectTier(t.id); }} className="ml-4">Select</Button>
										</div>
									</CardContent>
								</Card>
							</div>
						);
					})}
				</div>

				<Card id="register-form" className="max-w-3xl mx-auto">
					<CardHeader>
						<CardTitle>Sponsorship Registration</CardTitle>
					</CardHeader>
					<CardContent>
						<FormArea selectedTier={selectedTier} />
					</CardContent>
				</Card>
			</div>
		</div>
	);
}

function FormArea({ selectedTier }: { selectedTier: string }) {
	const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
	const [error, setError] = useState<string | null>(null);
	const [tier, setTier] = useState<string>(selectedTier || 'gold');

	useEffect(() => {
		setTier(selectedTier || 'gold');
	}, [selectedTier]);

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setError(null);
		setStatus('submitting');

		const form = e.currentTarget;
		const formData = new FormData(form);
		formData.set('tier', tier);
		const payload: Record<string, string> = {};
		formData.forEach((v, k) => {
			payload[k] = String(v || '');
		});

		try {
			const res = await fetch('/api/sponsor-registration', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(payload),
			});

			if (!res.ok) {
				const data = await res.json().catch(() => ({}));
				throw new Error(data?.error || 'Submission failed');
			}

			setStatus('success');
			form.reset();
		} catch (err: any) {
			setError(err?.message || 'Submission failed');
			setStatus('error');
		}
	};

	return (
		<div>
			{status === 'success' && (
				<div className="mb-4 rounded-md bg-green-50 border border-green-200 p-4 text-green-800">
					Thank you — your sponsorship registration has been received. We'll contact you shortly.
				</div>
			)}

			{status === 'error' && error && (
				<div className="mb-4 rounded-md bg-red-50 border border-red-200 p-4 text-red-800">{error}</div>
			)}

			<form className="grid grid-cols-1 gap-4" onSubmit={handleSubmit} aria-label="Sponsor registration form">
				<div className="grid md:grid-cols-2 gap-4">
					<div>
						<label htmlFor="company" className="text-sm font-medium mb-1 block">Organization / Company</label>
						<Input id="company" name="company" required aria-required="true" />
					</div>
					<div>
						<label htmlFor="contact" className="text-sm font-medium mb-1 block">Contact Person</label>
						<Input id="contact" name="contact" required aria-required="true" />
					</div>
				</div>

				<div className="grid md:grid-cols-2 gap-4">
					<div>
						<label htmlFor="email" className="text-sm font-medium mb-1 block">Email</label>
						<Input id="email" type="email" name="email" required aria-required="true" />
					</div>
					<div>
						<label htmlFor="phone" className="text-sm font-medium mb-1 block">Phone</label>
						<Input id="phone" name="phone" />
					</div>
				</div>

				<div>
					<label htmlFor="tier" className="text-sm font-medium mb-1 block">Sponsorship Tier</label>
					<select id="tier" name="tier" value={tier} onChange={(e) => setTier(e.target.value)} className="w-full rounded-md border px-3 py-2 text-sm">
						{tiers.map((t) => (
							<option key={t.id} value={t.id}>{t.name} — {t.price}</option>
						))}
					</select>
				</div>

				<div>
					<label htmlFor="message" className="text-sm font-medium mb-1 block">Message / Requirements</label>
					<textarea id="message" name="message" className="w-full rounded-md border p-3 min-h-[120px] text-sm" />
				</div>

					<div className="flex items-center justify-between">
						<div className="text-sm text-muted-foreground">We will contact you to confirm benefits, invoicing and logistics.</div>
						<Button
							type="submit"
							disabled={status === 'submitting'}
							className="bg-[#0aa7d2] text-white hover:bg-[#0a96c0] active:scale-95 transition-transform duration-150 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-4 focus:ring-[#0aa7d2]/20"
						>
							{status === 'submitting' ? 'Submitting…' : 'Submit Registration'}
						</Button>
					</div>
			</form>
		</div>
	);
}

export default SponsorRegistrationPage;

