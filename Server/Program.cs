var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.UseDefaultFiles();
app.UseStaticFiles();

int? secretNumber = null;

app.MapGet("/guess", (int number) =>
{
    if (secretNumber == null)
    {
        secretNumber = new Random().Next(1, 101);
    }
    if (number == secretNumber)
    {
        return "Correct!";
    }
    else if (number > secretNumber)
    {
        return "Less!";
    }
    else
    {
        return "More!";
    }
});

app.Run();
