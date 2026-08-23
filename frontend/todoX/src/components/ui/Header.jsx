import React from "react";

const Header = () => {
  // Hiển thị thương hiệu và lời giới thiệu của trang nhiệm vụ.
  return (
    <div className="space-y-2 text-center ">
      <h1 className="text-4xl font-bold text-transparent bg-primary bg-clip-text">
        TodoX
      </h1>
      <p className=" text-muted-foreground">
        Không có việc gì khó chỉ sợ mình không làm
      </p>
    </div>
  );
};

export default Header;
