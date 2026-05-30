
import {
  handleCoursePayment,
} from "../../utils/payment";

function CourseCard({
  course,
}) {

  // SAFE PRICES
  const originalPrice =
    course?.originalPrice ||
    course?.price ||
    0;

  const offerPrice =
    course?.offerPrice ||
    course?.price ||
    0;

  // DISCOUNT
  const discountPercentage =

    originalPrice > offerPrice

      ? Math.round(

          (
            (originalPrice -
              offerPrice) /

            originalPrice
          ) * 100

        )

      : 0;

  return (

    <div className="group overflow-hidden rounded-[32px] border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:border-indigo-500/30">

      {/* IMAGE */}
      <div className="relative overflow-hidden">

        <img
          src={course?.thumbnail}
          alt={course?.title}
          className="h-60 w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

        {/* CATEGORY */}
        <div className="absolute left-5 top-5 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur">

          {course?.category}

        </div>

        {/* OFFER BADGE */}
        {discountPercentage > 0 && (

          <div className="absolute right-5 top-5 rounded-full bg-emerald-500 px-4 py-2 text-xs font-bold text-white shadow-lg">

            {discountPercentage}% OFF

          </div>

        )}

      </div>

      {/* CONTENT */}
      <div className="p-7">

        {/* TITLE */}
        <h2 className="line-clamp-2 text-2xl font-black leading-tight text-white">

          {course?.title}

        </h2>

        {/* DESCRIPTION */}
        <p className="mt-4 line-clamp-3 leading-7 text-slate-400">

          {course?.description}

        </p>

        {/* PRICE */}
        <div className="mt-8 flex items-center justify-between gap-4">

          <div>

            {/* ORIGINAL */}
            {discountPercentage > 0 && (

              <div className="text-lg font-bold text-slate-500 line-through">

                ₹{originalPrice}

              </div>

            )}

            {/* OFFER */}
            <div className="mt-1 text-4xl font-black text-indigo-400">

              ₹{offerPrice}

            </div>

            {/* SAVE */}
            {discountPercentage > 0 && (

              <div className="mt-2 inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">

                Save ₹
                {originalPrice -
                  offerPrice}

              </div>

            )}

          </div>

          {/* BUTTON */}

   
{
  isPurchased ? (

    <button
      type="button"
      onClick={() =>
        navigate(
          `/student/learning/${course.id}`
        )
      }
      className="rounded-2xl bg-gradient-to-r from-emerald-500 to-green-500 px-6 py-3 font-bold text-white shadow-lg transition-all duration-300 hover:scale-105"
    >

      Continue Learning

    </button>

  ) : (

    <button
      type="button"
      onClick={(e) => {

        e.preventDefault();

        e.stopPropagation();

        handleCoursePayment(
          course
        );

      }}
      className="rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 px-6 py-3 font-bold text-white shadow-lg shadow-indigo-500/20 transition-all duration-300 hover:scale-105 hover:from-indigo-400 hover:to-purple-400"
    >

      Enroll Now

    </button>

  )
}
          <button
            type="button"
            onClick={(e) => {

              e.preventDefault();

              e.stopPropagation();

              handleCoursePayment(
                course
              );

            }}
            className="rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 px-6 py-3 font-bold text-white shadow-lg shadow-indigo-500/20 transition-all duration-300 hover:scale-105 hover:from-indigo-400 hover:to-purple-400"
          >

            Enroll Now

          </button>

        </div>

        {/* FOOTER */}
        <div className="mt-8 flex items-center justify-between border-t border-slate-800 pt-5">

          <div>

            <p className="text-xs uppercase tracking-wider text-slate-500">

              Duration

            </p>

            <h3 className="mt-1 font-semibold text-white">

              {course?.duration}

            </h3>

          </div>

          <div>

            <p className="text-xs uppercase tracking-wider text-slate-500">

              Students

            </p>

            <h3 className="mt-1 font-semibold text-white">

              {course?.students}+

            </h3>

          </div>

          <div>

            <p className="text-xs uppercase tracking-wider text-slate-500">

              Rating

            </p>

            <h3 className="mt-1 font-semibold text-amber-400">

              ⭐ {course?.rating}

            </h3>

          </div>

        </div>

      </div>

    </div>

  );

}

export default CourseCard;

