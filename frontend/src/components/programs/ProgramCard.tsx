'use client';

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface ProgramCardProps {
  name: string;
  slug: string;
  image: string;
  age: string;
  level: string;
  classes: string;
  description?: string;
  learn: string[];
  benefits: string[];
}

export default function ProgramCard({
  name,
  slug,
  image,
  age,
  level,
  classes,
  description,
  learn,
  benefits,
}: ProgramCardProps) {

  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="bg-white rounded-[36px] overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all"
    >

      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover hover:scale-105 transition"
        />
      </div>

      {/* Content */}
      <div className="p-6 md:p-8 space-y-5">

        <h3 className="text-2xl font-black text-slate-900">
          {name}
        </h3>

        {/* Short Description */}
        {description && (
          <p className="text-sm text-slate-500 font-medium leading-relaxed">
            {description}
          </p>
        )}

        {/* Program Info */}
        <div className="flex flex-wrap gap-2 text-[11px] font-bold uppercase tracking-wider">

          <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full">
            Age: {age}
          </span>

          <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full">
            Level: {level}
          </span>

          <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full">
            {classes}/week
          </span>

        </div>

        {/* Learn */}
        <div>
          <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">
            What Students Learn
          </p>

          <ul className="text-sm text-slate-600 space-y-1">
            {learn.map((item, i) => (
              <li key={i}>• {item}</li>
            ))}
          </ul>
        </div>

        {/* Benefits */}
        <div>
          <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">
            Benefits
          </p>

          <ul className="text-sm text-slate-600 space-y-1">
            {benefits.map((item, i) => (
              <li key={i}>• {item}</li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <Link
          href={`/enroll?program=${slug}`}
          className="inline-flex items-center gap-2 font-bold text-blue-600 hover:text-blue-700"
        >
          Enroll Now
          <ArrowRight size={16} />
        </Link>

      </div>
    </motion.div>
  );
}