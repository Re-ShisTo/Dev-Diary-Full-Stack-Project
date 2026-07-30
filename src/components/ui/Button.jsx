export default function Button(
    {
        type= "button",
        className = "",
        children,
        variant= "primary",
        ...rest

    }
) {
    const variants = {
        primary: "bg-primary text-white py-2 px-4 rounded-lg cursor-pointer",
        secondary: "bg-secondary text-primary py-2 px-4 rounded-lg border-1 cursor-pointer",
        sign: "bg-royalblue text-white py-2 px-4 rounded-xl cursor-pointer",
    }
    return <button type={type} className={`${variants[variant]} ${className}`} {...rest}>{children}</button>;
}