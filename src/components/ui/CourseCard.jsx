import { Link, useNavigate } from "react-router-dom";
import { Star, Users } from "lucide-react";
import { formatCurrency } from "../../utils/helpers";
import Button from "./Button";

function CourseCard({ course, locked = false, isPurchased = false }) {
  const navigate = useNavigate();

  const originalPrice = course?.originalPrice ?? course?.price ?? 0;
  const offerPrice = course?.offerPrice ?? course?.price ?? 0;
  const discountPercentage =
    originalPrice > offerPrice
      ? Math.round(((originalPrice - offerPrice) / originalPrice) * 100)
      : 0;

  const handleContinueLearning = () => {
    navigate(`/student/learning/${course.id}`);
  };

  return (
    <article className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft">
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 backdrop-blur">
          {course.category}
        </span>
        {isPurchased && (
          <span className="absolute right-3 top-3 rounded-full bg-green-500/90 px-3 py-1 text-xs font-semibold text-white">
            ✓ Purchased
          </span>
        )}
        {locked && !isPurchased && (
          <span className="absolute right-3 top-3 rounded-full bg-slate-900/85 px-3 py-1 text-xs font-semibold text-white">
            Premium
          </span>
        )}
      </div>
      <div className="space-y-4 p-5">
        <div>
          <p className="text-sm text-slate-500">{course.instructor}</p>
          <h3 className="mt-1 line-clamp-2 text-lg font-bold text-slate-900">
            {course.title}
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
          <span className="inline-flex items-center gap-1">
            <Star size={16} className="fill-amber-400 text-amber-400" />
            {course.rating}
          </span>
          <span className="inline-flex items-center gap-1">
            <Users size={16} />
            {course.totalStudents ?? 0}
          </span>
          <span>{course.duration}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div>
            {discountPercentage > 0 && (
              <div className="text-sm text-slate-500 line-through">
                {formatCurrency(originalPrice)}
              </div>
            )}
            <strong className="text-lg text-slate-900">
              {formatCurrency(offerPrice)}
            </strong>
            {discountPercentage > 0 && (
              <div className="mt-1 text-xs font-semibold text-emerald-600">
                {discountPercentage}% OFF
              </div>
            )}
          </div>
          {isPurchased ? (
            <Button
              onClick={handleContinueLearning}
              className="px-3"
              variant="primary"
            >
              Continue Learning
            </Button>
          ) : (
            <Link to={`/course/${course.id}`}>
              <Button
                className="px-3"
                variant={locked ? "secondary" : "primary"}
              >
                {locked ? "Preview" : "Enroll Now"}
              </Button>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export default CourseCard;
