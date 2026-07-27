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
        primary: "bg-primary text-white py-2 px-4 rounded-lg",
        secondary: "bg-secondary text-primary py-2 px-4 rounded-lg border-1",
    }
    return <button type={type} className={`${variants[variant]} ${className}`} {...rest}>{children}</button>;
}