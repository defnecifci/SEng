using System;

class Program
{
    static void Main()
    {
        Random random = new Random();

        for (int i = 1; i <= 100; i++)
        {
            int dice = random.Next(1, 7); 
            Console.WriteLine("Dice number " + i + ": " + dice);
        }
    }
}