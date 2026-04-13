export function ProfileIntro() {
  return (
    <header className="flex flex-row items-center gap-4 w-full">
      <div className="w-[92px] h-[92px] rounded-full flex-shrink-0 overflow-hidden bg-amber-400 flex items-center justify-center">
        <img
          src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=1"
          alt="John Chimaobi"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex flex-col justify-center gap-1">
        <span className="text-grey-1 text-xl leading-[26px] font-normal">
          John Chimaobi
        </span>
        <span className="text-grey-2 text-sm leading-[180%] font-normal">
          Software Engineer at MyAI
        </span>
        <div className="inline-flex w-fit">
          <span className="bg-grey-4 text-grey-2 text-xs font-normal rounded-xl px-2.5 py-0.5 leading-none">
            @codemobii
          </span>
        </div>
      </div>
    </header>
  );
}
